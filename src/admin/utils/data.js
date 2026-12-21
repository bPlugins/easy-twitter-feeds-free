import { elementorTabIcon, gutenbergTabIcon, phpTabIcon, shortcodeTabIcon } from './icons';

const slug = 'easy-twitter-feeds';

export const dashboardInfo = (info) => {
    const { version, adminUrl, thumbnail } = info;

    return {
        name: 'Easy Twitter Feeds',
        displayName: 'Easy Twitter Feeds - Embed Social Media Posts with Live Updates',
        description: 'Embed an X (Twitter) timeline, Follow Button and Tweet Button. Pro adds single posts, videos and hashtag buttons.',
        slug,
        version,
        displayOurPlugins: true,
        media: {
            logo: `https://ps.w.org/${slug}/assets/icon-256x256.png`,
            thumbnail, // shipped in assets/images/, URL comes from PHP
            // proThumbnail: `https://bplugins.com/wp-content/themes/b-technologies/assets/images/products/${slug}-pro.png`,
            // video: 'https://www.youtube.com/watch?v=izJKf8Lj1xE',
            isYoutube: false
        },
        pages: {
            org: `https://wordpress.org/plugins/${slug}/`,
            // landing: `https://bplugins.com/products/${slug}/`,
            // docs: `https://bplugins.com/docs/${slug}/`,
            pricing: `https://bplugins.com/products/${slug}/pricing`,
        },
        freemius: {
            product_id: 14839,
            plan_id: 24722,
            public_key: 'pk_ba9a28a91e7b8f97d024123dad59c'
        },
        adminUrl,
        startButton: {          // ← new — drives the primary CTA button in the hero card
            label: 'Start Now',
            url: `${adminUrl}post-new.php?post_type=easy-twitter-feeds`
        }
    }
}

export const demoInfo = {
    allInOneLabel: 'See All Demos',
    allInOneLink: 'https://bplugins.com/products/easy-twitter-feeds/#demos',
    demos: [
        {
            title: 'Follow Button',
            url: 'https://bblockswp.com/demo/twitter-follow-button/'
        },
        {
            title: 'Tweet Button',
            url: 'https://bblockswp.com/demo/twitter-tweet-button/'
        },
        {
            title: 'Hashtag Button (Pro)',
            url: 'https://bblockswp.com/demo/twitter-has-tag-button/'
        },
        {
            title: 'Single Video (Pro)',
            url: 'https://bblockswp.com/demo/single-demo/'
        },
        {
            title: 'Single Post (Pro)',
            url: 'https://bblockswp.com/demo/twitter-single-post/'
        },

    ]
}

// Plan data for the Pricing and Feature Comparison pages, bundled so the dashboard makes no request.
// Copied from https://api.bplugins.com/wp-json/bpl/v1/products/14839 on 2026-12-19; refresh it when plans or prices change.
// Changes from the API, so the lists match what each plugin does: "Add Tweet Button with Text" and the timeline shortcode's
// lang/chrome attributes are listed under Free too; the block-only Pro options say "in the Block".
export const productInfo = {
    "id": "14839",
    "plans": [
        {
            "id": "24721",
            "name": "free",
            "title": "Free",
            "description": null,
            "features": [
                {
                    "title": "Add Twitter Timeline Feed"
                },
                {
                    "title": "Timeline Height, Width &amp; Theme"
                },
                {
                    "title": "Include Twitter Follow Button"
                },
                {
                    "title": "Style Follow Button Colors &amp; Size"
                },
                {
                    "title": "Add Tweet Button with Text"
                },
                {
                    "title": "Timeline Shortcode: Language &amp; Header/Footer (lang, chrome)"
                }
            ]
        },
        {
            "id": "24722",
            "name": "pro",
            "title": "Pro",
            "description": null,
            "pricing": [
                {
                    "licenses": 1,
                    "lifetime": 29.99
                },
                {
                    "licenses": 3,
                    "lifetime": 79.99
                },
                {
                    "licenses": null,
                    "lifetime": 199.99
                }
            ],
            "features": [
                {
                    "title": "Add Twitter Timeline Feed"
                },
                {
                    "title": "Timeline Height, Width &amp; Theme"
                },
                {
                    "title": "Include Twitter Follow Button"
                },
                {
                    "title": "Style Follow Button Colors &amp; Size"
                },
                {
                    "title": "Hide Timeline Header &amp; Footer in the Block"
                },
                {
                    "title": "Translate Timeline Language in the Block"
                },
                {
                    "title": "Timeline Shortcode: Language &amp; Header/Footer (lang, chrome)"
                },
                {
                    "title": "Choose the X or Twitter Icon on Buttons"
                },
                {
                    "title": "Add Tweet Button with Text"
                },
                {
                    "title": "Hashtag Button (Post #hashtag)"
                },
                {
                    "title": "Embed Twitter Post Videos"
                },
                {
                    "title": "Embed Specific Twitter Posts"
                }
            ]
        }
    ]
};

export const pricingInfo = {
    logo: `https://ps.w.org/${slug}/assets/icon-256x256.png`, // Optional
    pluginId: 14839,
    planId: 24722,
    licenses: [
        1,
        3,
        null
    ],
    button: {
        label: 'Buy Now ➜'
    },
    featured: {
        selected: 3, // choose from licenses item
    }
}


export const welcomeInfo = (adminUrl) => ({
    keywords: ['Timeline', 'Follow Button', 'Tweet Button', 'Hashtag Button (Pro)', 'Single Video (Pro)', 'Single Post (Pro)'],
    keywordsLabel: 'Choose a Feed Type',
    gettingStarted: {
        tabs: [
            {
                key: 'gutenberg',
                label: 'Gutenberg',
                icon: gutenbergTabIcon,
                steps: [
                    {
                        num: 1,
                        title: 'Add the Twitter Feed Block',
                        body: 'Open the block editor on any post or page. Click the <strong>+</strong> icon in the top-left corner, search for <strong>Twitter Feed</strong> (or type <strong>/twitter feed</strong> in an empty paragraph) and insert the <strong>Twitter Feed</strong> block.',
                        link: { url: `${adminUrl}post-new.php`, label: 'Open Editor' }
                    },
                    {
                        num: 2,
                        title: 'Choose a Feed Type',
                        body: 'Choose a feed type: <strong>Timeline</strong>, <strong>Follow Button</strong> or <strong>Tweet Button</strong>. <strong>Hashtag Button</strong>, <strong>Single Video</strong> and <strong>Single Post</strong> need Pro.'
                    },

                    {
                        num: 3,
                        title: 'Publish',
                        body: 'Once everything is configured, click Publish. Make sure you have entered the <strong>Username</strong> (in Pro, the post <strong>ID</strong> or <strong>Video ID</strong> for a single post or video).'
                    }
                ]
            },
            {
                key: 'shortcode',
                label: 'ShortCode',
                icon: shortcodeTabIcon,
                steps: [
                    {
                        num: 1,
                        title: 'Add a New Feed',
                        body: 'Go to <strong>Easy Twitter &rsaquo; Add New</strong> in your WordPress admin. The new feed opens with a Twitter Feed block.',
                        link: { url: `${adminUrl}post-new.php?post_type=easy-twitter-feeds`, label: 'Add New' }
                    },
                    {
                        num: 2,
                        title: 'Choose a Feed Type',
                        body: 'Choose a feed type: timeline, follow button or tweet button, then enter the X username in the block settings. Hashtag button, single video and single post need Pro.'
                    },

                    {
                        num: 3,
                        title: 'Publish & Copy the Shortcode',
                        body: 'Publish the feed. Go back to <strong>Easy Twitter &rsaquo; All Easy Twitter</strong>: the feed\'s shortcode (e.g. <code>[etf id=2943]</code>) is in the ShortCode column. Click it to copy it to the clipboard.'
                    },
                    {
                        num: 4,
                        title: 'Paste Anywhere',
                        body: 'Paste the copied shortcode (e.g. <code>[etf id=2943]</code>) into any post, page, widget area, or block using the <strong>Shortcode</strong> block.'
                    }
                ]
            },
            {
                key: 'elementor',
                label: 'Elementor',
                icon: elementorTabIcon,
                steps: [
                    {
                        num: 1,
                        title: 'Create a Feed',
                        body: 'Go to <strong>Easy Twitter &rsaquo; Add New</strong>, choose a feed type, enter the X username, then publish. Copy the feed\'s shortcode from the ShortCode column of <strong>All Easy Twitter</strong>.',
                        link: { url: `${adminUrl}post-new.php?post_type=easy-twitter-feeds`, label: 'Add New' }
                    },
                    {
                        num: 2,
                        title: 'Add a Shortcode Widget',
                        body: 'Open the Elementor editor on any page. Search for the <strong>Shortcode</strong> widget and drag it to your desired location on the canvas.'
                    },
                    {
                        num: 3,
                        title: 'Enter & Preview',
                        body: 'Type <code>[etf id=YOUR_ID]</code> into the widget\'s Shortcode field (replace <em>YOUR_ID</em> with your feed\'s ID) and click <strong>Preview</strong> to see the feed.'
                    }
                ]
            },
            {
                key: 'php',
                label: 'Theme / PHP',
                icon: phpTabIcon,
                steps: [
                    {
                        num: 1,
                        title: 'Create a Feed',
                        body: 'Go to <strong>Easy Twitter &rsaquo; Add New</strong>, choose a feed type, enter the X username, then publish. Note the feed\'s ID from the shortcode in the ShortCode column of <strong>All Easy Twitter</strong>.',
                        link: { url: `${adminUrl}post-new.php?post_type=easy-twitter-feeds`, label: 'Add New' }
                    },
                    {
                        num: 2,
                        title: 'Open Your Template',
                        body: 'Open the theme template file where you want to show the feed — for example <code>single.php</code>, <code>page.php</code>, or a custom template part.'
                    },
                    {
                        num: 3,
                        title: 'Render via do_shortcode',
                        body: 'Add <code>&lt;?php echo do_shortcode(\'[etf id=YOUR_ID]\'); ?&gt;</code> in your template (replace <em>YOUR_ID</em> with your feed\'s ID) to show the feed on the front end.'
                    }
                ]
            }
        ]
    },
    changelogs: [
        {
            version: '1.3.0 – 19 Dec, 26',
            type: 'update',
            list: [
                '<strong>New</strong> A Height setting for the timeline block',
                '<strong>Fixed</strong> A username typed with "@" now works in the block and the shortcodes',
                '<strong>Security</strong> Style options, colours and shortcode output are sanitized and escaped',
                '<strong>Removed</strong> The opt-in screen, usage tracking and promotion banners',
                '<strong>Changed</strong> No fonts are loaded from Google, and the free block no longer contains Pro-only options'
            ]
        },
        {
            version: '1.2.12 – 13 April, 26',
            type: 'update',
            list: [
                '<strong>New</strong> Added new modern dashboard'
            ]
        },
        {
            version: '1.2.11 – 11 April, 25',
            type: 'update',
            list: [
                '<strong>Update</strong> Some issues fixed;',
            ]
        },
        {
            version: '1.2.10 – 27 Jan, 24',
            type: 'update',
            list: [
                '<strong>Update</strong> Freemius sdk updates',
            ]
        },
        {
            version: '1.2.9 – 16 Dec, 24',
            type: 'update',
            list: [
                '<strong>Update</strong> pro feature problem fixed',
            ]
        }
    ],
    changelogsLimit: 6,
    changelogsReadMoreLabel: 'View More Changelogs',
})