import 'dotenv/config'
import fs from 'fs'
import { SpeechifyClient } from '@speechify/api'
import { apiPlugin, storyblokInit } from "@storyblok/js";
import { draftMode } from 'next/headers';

const client = new SpeechifyClient({
  token: process.env.SPEECHIFY_TOKEN
})

const { storyblokApi } = storyblokInit({
  accessToken: process.env.NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN,
  use: [apiPlugin],
  apiOptions: {
    region: "us",
  },
});

const fetchStoryblokStory = async () => {
  const { isEnabled } = await draftMode()
  const isForceDraft = process.env.FORCE_STORYBLOK_DRAFT === 'true';
  const version = isEnabled || isForceDraft || process.env.NODE_ENV !== 'production' ? 'draft' : 'published';
  
  const res = await storyblokApi?.get("cdn/stories/about-new", {
    version,
  });

  const audioSection = res.data.story.content.body.filter(section => section.component === "about-audio")[0]

  return audioSection.caption
};

const input = await fetchStoryblokStory()

const res = await client.tts.audio.speech({
  input,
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