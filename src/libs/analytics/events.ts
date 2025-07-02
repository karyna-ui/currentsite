// Event property interfaces for common events
export interface CTAProps {
  cta_text: string;
  destination_url?: string;
  cta_type?: "button" | "link" | "banner" | "navigation";
  cta_location?: string; // Where the CTA appears (e.g., "header_button", "footer", "hero")
}

export interface NewsletterProps {
  email: string;
  source: string;
  list_type?: string;
}

export interface ContactFormProps {
  name: string;
  email: string;
  company: string;
  message?: string;
  phone?: string;
}

export interface DemoRequestProps {
  name: string;
  email: string;
  company: string;
  company_size?: string;
  use_case?: string;
}

export interface ContentProps {
  content_type: string;
  content_title?: string;
  content_id?: string;
  engagement_time?: number;
}

export interface NavigationProps {
  navigation_type: string;
  destination?: string;
  menu_section?: string;
}

export interface VoiceChatProps {
  session_id?: string;
  audio_duration?: number;
  error_type?: string;
  error_message?: string;
  permission_granted?: boolean;
}

// New standardized interfaces for consistent single-object parameters
export interface FormEventProps {
  form_name: string;
  form_type?: string;
  field_name?: string;
  completion_rate?: number;
}

export interface NavigationEventProps extends NavigationProps {
  destination?: string;
  search_query?: string;
}

export interface ProductEventProps {
  plan_viewed?: string;
  feature_name?: string;
  click_location?: string;
}

export interface VoiceEventProps extends VoiceChatProps {
  error_type?: string;
  error_message?: string;
  permission_granted?: boolean;
}

// Unified EVENTS object - flat structure with all events
export const EVENTS = {
  // NEW: A single, standardized event for all general-purpose CTAs
  ctaClick: (props: CTAProps) => ({
    event: `cta:click_${props.cta_text.toLowerCase().replace(/\s+/g, "_")}`,
    props,
  }),

  // Form events
  submitNewsletter: (props: NewsletterProps) => ({
    event: "form:submit_newsletter",
    props,
  }),
  submitContact: (props: ContactFormProps) => ({
    event: "form:submit_contact",
    props,
  }),
  submitDemoRequest: (props: DemoRequestProps) => ({
    event: "form:submit_demo_request",
    props,
  }),
  startForm: (props: FormEventProps) => {
    return { event: "form:start_form", props };
  },
  abandonForm: (props: FormEventProps) => {
    return { event: "form:abandon_form", props };
  },

  // Content events
  playVideo: (
    props: ContentProps & { video_id: string; duration?: number }
  ) => ({ event: "content:play_video", props }),
  downloadWhitepaper: (props: ContentProps & { whitepaper_title: string }) => ({
    event: "content:download_whitepaper",
    props,
  }),
  viewCaseStudy: (props: ContentProps & { case_study_title: string }) => ({
    event: "content:view_case_study",
    props,
  }),
  expandFAQ: (props: ContentProps & { faq_question: string }) => ({
    event: "content:expand_faq",
    props,
  }),
  shareContent: (props: ContentProps & { share_method: string }) => ({
    event: "content:share_content",
    props,
  }),

  // Navigation events
  menuOpen: (props: NavigationProps) => {
    return { event: "navigation:menu_open", props };
  },
  menuClose: (props: NavigationProps) => {
    return { event: "navigation:menu_close", props };
  },
  linkClick: (props: NavigationEventProps) => {
    return { event: "navigation:link_click", props };
  },
  search: (props: NavigationEventProps) => {
    return { event: "navigation:search", props };
  },

  // Product events
  demoRequest: (props: DemoRequestProps) => ({
    event: "product:demo_request",
    props,
  }),
  viewPricing: (props: ProductEventProps) => {
    return { event: "product:pricing_view", props };
  },
  exploreFeature: (props: ProductEventProps) => {
    return { event: "product:feature_explore", props };
  },

  // Voice chat events
  startVoiceChat: (props: VoiceChatProps) => ({
    event: "voice:start_session",
    props,
  }),
  stopVoiceChat: (props: VoiceChatProps) => ({
    event: "voice:stop_session",
    props,
  }),
  voiceChatError: (props: VoiceEventProps) => {
    return { event: "voice:error", props };
  },
  voiceChatPermission: (props: VoiceEventProps) => {
    return { event: "voice:permission_request", props };
  },
} as const;
