export type PylonChatSettings = {
  app_id: string;
  email: string;
  name: string;
  avatar_url?: string;
  email_hash?: string;
};

export type PylonIdentity = {
  email: string;
  name: string;
  emailHash?: string;
};

declare global {
  interface Window {
    pylon?: { chat_settings: PylonChatSettings };
  }
}
