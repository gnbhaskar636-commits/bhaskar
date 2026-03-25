import { GoogleGenAI, Type } from "@google/genai";
import { collection, addDoc, serverTimestamp, getDoc, doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const runDailyAutomation = async () => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const metaRef = doc(db, 'metadata', 'automation');
    const metaSnap = await getDoc(metaRef);
    
    if (metaSnap.exists() && metaSnap.data().lastDailyUpdate === today) {
      console.log('Daily automation already ran today.');
      return;
    }

    console.log('Running daily AI content automation...');

    const model = "gemini-3-flash-preview";
    const prompt = `Generate a daily update for an AI Hub. Provide:
    1. A new AI Tool recommendation (name, description, category: "AI Tools").
    2. A new AI Fact or Knowledge piece (title, description, category: "AI Knowledge").
    3. An AI Art prompt idea (title, description, category: "AI Art").
    
    Return the result as a JSON array of 3 objects with fields: title, description, category.`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              category: { 
                type: Type.STRING,
                enum: ["AI Art", "AI Tools", "AI Knowledge"]
              }
            },
            required: ["title", "description", "category"]
          }
        }
      }
    });

    const content = JSON.parse(response.text);

    for (const item of content) {
      // For images, we'll use a placeholder seeded with the title to make it look "automated"
      const seed = item.title.replace(/\s+/g, '-').toLowerCase();
      const imageUrl = `https://picsum.photos/seed/${seed}/800/800`;
      
      await addDoc(collection(db, 'aiContent'), {
        ...item,
        imageUrl,
        createdAt: serverTimestamp(),
        isAutomated: true
      });
    }

    await setDoc(metaRef, { lastDailyUpdate: today }, { merge: true });
    console.log('Daily automation completed successfully.');
  } catch (error) {
    console.error('Daily automation failed:', error);
  }
};
