import { Integration, DemoQuery, FeatureBlock, Testimonial, FAQItem } from '../types';

export const INTEGRATIONS: Integration[] = [
  { id: 'gdrive', name: 'Google Drive', icon: 'FolderKanban', color: 'bg-emerald-50 text-emerald-600 border-emerald-100', connected: true, type: 'drive' },
  { id: 'gmail', name: 'Gmail', icon: 'Mail', color: 'bg-red-50 text-red-600 border-red-10 border-red-100', connected: true, type: 'email' },
  { id: 'gcal', name: 'Google Calendar', icon: 'Calendar', color: 'bg-blue-50 text-blue-600 border-blue-100', connected: true, type: 'calendar' },
  { id: 'discord', name: 'Discord', icon: 'MessageSquare', color: 'bg-indigo-50 text-indigo-600 border-indigo-100', connected: true, type: 'discord' },
  { id: 'notion', name: 'Notion Docs', icon: 'FileText', color: 'bg-zinc-50 text-zinc-600 border-zinc-100', connected: false, type: 'drive' },
  { id: 'slack', name: 'Slack Chats', icon: 'Slack', color: 'bg-amber-50 text-amber-600 border-amber-100', connected: false, type: 'discord' }
];

export const DEMO_QUERIES: DemoQuery[] = [
  {
    id: 'fundraiser',
    question: 'What was decided about our spring fundraiser and the final budget?',
    summary: 'The spring charity fundraiser will be held on **Saturday, October 10th** from **2:00 PM to 6:00 PM** at the Student Union Plaza. The total approved budget is **$1,200** with an expected revenue target of **$5,000**. Ticket pricing is set at $10 for students and $15 for general admission. Sarah Jenkins remains the lead coordinator.',
    citations: [
      {
        source: 'Google Drive',
        type: 'drive',
        title: 'Fundraiser_Proposal_V2.docx',
        snippet: 'Section 4.1: Budget is capped at $1,200 max. All inventory costs and permits must be finalized by early October. Location confirmed at Student Union Plaza.',
        time: 'Updated 3 days ago'
      },
      {
        source: 'Discord',
        type: 'discord',
        title: '#finance-planning',
        snippet: 'Sarah Jenkins: "@here confirmed with general affairs that we can set tickets to $10 for student IDs, general admission is $15. Budget approved in ASB yesterday."',
        time: 'Yesterday at 3:14 PM'
      },
      {
        source: 'Google Calendar',
        type: 'calendar',
        title: 'Spring Fundraiser Execution Phase',
        snippet: 'Saturday, Oct 10, 14:00 - 18:00. Location: Student Union Plaza. Organizer: Sarah Jenkins',
        time: 'Occurs in 4 weeks'
      }
    ]
  },
  {
    id: 'sponsorships',
    question: 'Who owns corporate sponsorship outreach and what is our target?',
    summary: 'Sponsorship outreach is co-led by **Marcus Vance** (President) and **Jessica Lee** (VP of Relations). The target goal for corporate sponsorships is **$4,000**, with **$2,500** already committed from local businesses (including Red Bull and TechNexus). Marcus is awaiting response from Google College Relations.',
    citations: [
      {
        source: 'Gmail Thread',
        type: 'email',
        title: 'Re: Corporate sponsor package inquiry',
        snippet: 'Jessica: "I sent the updated prospectus to both Red Bull campus reps and TechNexus. TechNexus confirmed $1,500 sponsorship. Red Bull supplying 4 cases plus $1,000."',
        time: '2 days ago'
      },
      {
        source: 'Google Drive',
        type: 'drive',
        title: '2026_Sponsorship_Outreach.xlsx',
        snippet: 'Tab 1: Outbound Leads -> Column G Status: Google (Pending - Marcus contacting relations team), TechNexus (Confirmed - $1,500), Red Bull (Confirmed - $1,000). Total: $2,500 / $4,000 target.',
        time: 'Edited 8 hours ago'
      }
    ]
  },
  {
    id: 'delegation',
    question: 'What happened while I was out sick last week? Give me action items.',
    summary: 'During your absence, the executive board finalized the event checklist for Club Fair. Two critical milestones were established, and three urgent action items were assigned. The main deadline is this Friday.',
    citations: [
      {
        source: 'Google Drive',
        type: 'drive',
        title: 'Meeting_Minutes_June_3.pdf',
        snippet: 'Decision made: Expand table space to double-booth. Assigned: Dave to print 200 booklets by Wed night, Clara to coordinate board shifts by Thurs morning.',
        time: 'June 3, 2026'
      },
      {
        source: 'Discord',
        type: 'discord',
        title: '#board-announcements',
        snippet: 'Clara: "Hey guys, reminder that all officers need to log their available hours for the Club Fair shift worksheet in the pinned Drive spreadsheet by Thursday morning!"',
        time: 'June 5, 2026'
      }
    ]
  },
  {
    id: 'transition',
    question: 'Where do we stand with officer transition planning and historical handbooks?',
    summary: 'The previous board handbooks from 2024 and 2025 have been indexed. Executive templates have been consolidated into `/Archive/Transitions`. **Alex Rivera** has been scheduled to complete the transition review on June 15th.',
    citations: [
      {
        source: 'Google Drive',
        type: 'drive',
        title: 'Officer_Transition_Manual_24-25.pdf',
        snippet: 'This PDF outlines core login protocols, bank account administrative sign-offs, and room reservation instructions. Kept in root folder /Archive under transitions.',
        time: 'Last year'
      },
      {
        source: 'Gmail Thread',
        type: 'email',
        title: 'Transition checklist & handover plan',
        snippet: 'Alex: "I organized all previous docs into the standard Archive folder on Drive. Let\'s make sure we do a face-to-face handover on GMeet on Monday the 15th dev-team."',
        time: 'June 4, 2026'
      }
    ]
  }
];

export const FEATURE_BLOCKS: FeatureBlock[] = [
  {
    title: 'Keep continuous team alignment',
    outcome: 'Meeting Intelligence',
    description: 'Stop scanning hour-long transcriptions. Clubbit compiles source-backed briefs from your meeting transcripts, recorded notes, and follow-ups to highlight decisions and actions, designed to improve visibility and execution.',
    badge: '1-Click Summaries'
  },
  {
    title: 'Know why decisions were made',
    outcome: 'Decision Registry',
    description: 'Officers change, but records shouldn’t. Clubbit helps organizations stay organized by caching a timeline of choices, referencing drafts and chats. No more debate about why policies were updated.',
    badge: 'Institutional Memory'
  },
  {
    title: 'Stay aligned with zero friction',
    outcome: 'Unified Command Center',
    description: 'Query and review integrated updates inside one workspace. Search connected Drive documents, email threads, and Discord threads without constant tab hopping.',
    badge: 'Unified Command'
  },
  {
    title: 'Conduct seamless officer handoffs',
    outcome: 'Helper Playbooks',
    description: 'Transitioning boards can feel chaotic. Clubbit compiles operational handoff playbooks based on your year’s records, contacts, and recurring meeting guides.',
    badge: 'Frictionless Handover'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "With five different committees running on Discord, GDrive, and text, pieces were constantly dropping. Clubbit linked it all. I can find our previous year's files on the active dashboard. It helps our organization stay organized term-to-term.",
    author: "Rohan Gupta",
    role: "Student Government President",
    org: "SGA Student Council",
    avatarSeed: "rohan"
  },
  {
    quote: "Every year we lose critical folder locations when the old board graduates. Clubbit acts as a persistent historical registry. Our new leaders are already synchronized because of these source-backed answers.",
    author: "Elena Markova",
    role: "Entrepreneurship Club President",
    org: "Startup Alliance Association",
    avatarSeed: "elena"
  },
  {
    quote: "Meeting minutes used to go into Google Docs and get completely forgotten. Now Clubbit extracts checkboxes, matches them against chats, and helps officers stay updated on action items. Beautiful designs.",
    author: "Devon Carter",
    role: "Business Club Vice President",
    org: "Alpha Business Roundtable",
    avatarSeed: "devon"
  },
  {
    quote: "Transitioning a large cultural cabinet used to take weeks of files hand-over. Now we have an automated handbook framework indexing previous planning milestones instantly. It is designed to improve our execution.",
    author: "Maya Lin",
    role: "Cultural Organization Officer",
    org: "Cultural Coalition Group",
    avatarSeed: "maya"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Does Clubbit replace Google Drive, Slack, or Discord?",
    answer: "No. Clubbit does not replace the productivity and communication tools your organization already loves. Instead, it sits directly on top of them as an intelligent, secure layout, giving you the ability to coordinate, plan, and cross-reference information without ever needing to jump between tabs."
  },
  {
    question: "How secure is our campus organization's data?",
    answer: "Extremely secure. All connected tools are accessed using official read-only Google OAuth and Discord bot APIs. We utilize secure HTTPS encryption protocols at rest, and we do not use your organization's private documents or chat notes to train standard public AI models."
  },
  {
    question: "How do officer transitions work with Clubbit?",
    answer: "At the end of a term, the outgoing president simply invites the new executive team to the Clubbit workspace. All previous answers, decision records, and summary cards remain accessible so incoming leaders don't have to start from scratch."
  },
  {
    question: "Is Clubbit free for student organizations?",
    answer: "Yes, we have a fully functional Free Plan that supports active student organizations with up to 10 board members and standard document querying. For larger campus-wide groups and national student associations, we offer a Premium Workspace."
  },
  {
    question: "How difficult is it to set up Clubbit initially?",
    answer: "Setting up takes less than two minutes. A student leader simply logs in, authorizes their organization's Google Drive folder, connects the Discord server, and Clubbit automatically begins modeling the files, calendars, and communications."
  }
];
