// Set by PHP (EASY_TF_EASY_TWITTER_FEEDS::editorData): the dashboard's Pricing tab for admins, the public pricing page for others
export const pricingUrl = () => window.easyTfEditor?.pricingUrl || 'https://bplugins.com/products/easy-twitter-feeds/pricing';

// The X username without a leading "@" (typing "@name" in the block works the same as "name")
export const xHandle = name => String(name || '').trim().replace(/^@+/, '');
