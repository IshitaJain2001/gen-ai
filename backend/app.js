
import express from "express" 
import Groq from "groq-sdk";
import cors from "cors"
import dotenv from "dotenv"
const app= express()
dotenv.config()
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY
 });
app.use(express.json())
app.use(cors())
async function main(text) {
  const completion = await groq.chat.completions
    .create({
      messages: [
        {
          role: "user",
          content: text,
        },
      ],
      model: "llama3-8b-8192",
    })
   return completion
}




app.post("/search", (req, res)=>{
main(req.body.text)
 .then((chatCompletion) => {
      console.log(chatCompletion.choices[0]?.message?.content || "");
      res.json({
        "answer":chatCompletion.choices[0]?.message?.content || ""
      })
    })
    .catch((e)=>{
res.json({
  e: e.message
})
    })
})

app.listen(3000)