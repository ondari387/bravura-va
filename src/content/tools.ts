import type { IconName } from "@/components/ui/Icon";

/**
 * Tools shown in the moving strip. Names are set in our own typeface.
 * To show an official logo, save it in /public/images/tools and set `logo` (check each brand's usage rules first).
 */
export const tools: { name: string; icon: IconName; logo?: string }[] = [
  { name: "Gmail", icon: "mail" }, { name: "Google Sheets", icon: "chart" }, { name: "Microsoft Excel", icon: "calculator" },
  { name: "Microsoft Office", icon: "fileText" }, { name: "Google Calendar", icon: "calendar" }, { name: "Canva", icon: "palette" },
  { name: "WordPress", icon: "monitor" }, { name: "Divi", icon: "layers" }, { name: "Shopify", icon: "cart" },
  { name: "Amazon Seller Central", icon: "store" }, { name: "Slack", icon: "message" }, { name: "Zoom", icon: "play" },
  { name: "Trello", icon: "listChecks" }, { name: "Asana", icon: "checkCircle" }, { name: "Notion", icon: "book" },
  { name: "HubSpot", icon: "target" }, { name: "QuickBooks", icon: "coins" }, { name: "Xero", icon: "landmark" },
  { name: "Mailchimp", icon: "send" }, { name: "Zapier", icon: "zap" }, { name: "ChatGPT", icon: "bot" }, { name: "Claude", icon: "sparkles" },
];
