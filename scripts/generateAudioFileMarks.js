import 'dotenv/config'
import fs from 'fs'
import { SpeechifyClient } from '@speechify/api'

const client = new SpeechifyClient({
  token: process.env.SPEECHIFY_TOKEN
})

const res = await client.tts.audio.speech({
  input: `A Berkeley professor struggling to find a sufficient machine for her research on the confidential computation of AI (aiming to ensure user privacy isn’t compromised by companies).

A startup trying to train an AI model for their own use case, giving up after realizing how much renting machines would reduce their runway.

A bright developer, who had built an app similar to Perplexity using the OpenAI API, only to be forced to drastically limit users due to the API rate limit and excessive costs.

From vantage points within startups and academia, Hyperbolic founders Jasper Zhang and Yuchen Jin saw talented people with promising ideas not coming to fruition. Their bottleneck to progress was not a lack of talent or enthusiasm, but compute. So they looked for it.

It wasn’t hard to find, it just wasn’t accessible. There are over two billion1 personal computers in the world and most of them sit idle for more than 19 hours a day2. Additionally, a common situation has emerged where companies reserve machines from data centers for years, only to abandon strategies that leave their purchased resources untouched. This prevalence has only been exacerbated by advancements in efficiency. 

Understanding the scale of underutilized GPUs was a eureka moment for me. If we could make it universally possible to run AI models on consumer-grade hardware in a way that’s both performant and affordable, we could significantly increase access to supply for developers and researchers worldwide.
— Yuchen Jin, Hyperbolic CTO and Co-Founder

Hyperbolic was founded to ensure generational breakthroughs aren’t left in the dust simply because great brain power lacks affordable computing power. We believe the future of AI is collaborative and open, and we’re working to make it possible every day.

At Hyperbolic, we believe that we go further faster when we go together, and we’re building the definitive platform to help entrepreneurs and developers realize their AI dreams.
— Jasper Zhang, Hyperbolic CEO and Co-Founder`,
  voiceId: 'victoria',
  outputFormat: 'mp3',
})

const { audioFormat, audioData, speechMarks } = res

const audioPath = `public/output.${audioFormat}`
const marksPath = `public/speechmarks.json`

if (!fs.existsSync('public')) {
  fs.mkdirSync('public')
}

fs.writeFileSync(audioPath, Buffer.from(audioData, 'base64'))
console.log(`Saved audio to ${audioPath}`)

fs.writeFileSync(marksPath, JSON.stringify(speechMarks, null, 2))
console.log(`Saved speech marks to ${marksPath}`)