import { useStoryblokApi } from '@storyblok/react';
import { useEffect, useState } from 'react';

interface StoryblokStory {
  name: string;
  content: any;
  slug: string;
  [key: string]: any;
}

export function useStoryblokStory(slug: string) {
  const storyblokApi = useStoryblokApi();
  const [story, setStory] = useState<StoryblokStory | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    if (!slug) return;

    const fetchStory = async () => {
      try {
        setIsLoading(true);
        const { data } = await storyblokApi.get(`cdn/stories/${slug}`, {
          version: 'draft', // todo: figure out this part
        });
        setStory(data.story);
      } catch (err) {
        console.error(err);
        setError(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStory();
  }, [slug, storyblokApi]);

  return { story, isLoading, error };
}