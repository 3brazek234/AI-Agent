
export const toolsDefinition = [
  {
    functionDeclarations: [
      {
        name: "get_reddit_posts",
        description: "Fetch the top trending posts from a specific subreddit on Reddit.",
        parameters: {
          type: "OBJECT",
          properties: {
            subreddit: {
              type: "STRING",
              description: "The name of the subreddit, e.g. 'programming' or 'javascript'",
            },
          },
          required: ["subreddit"],
        },
      },
    ],
  },
];

// src/tools.js

export const functions = {
  get_reddit_posts: async ({ subreddit }) => {
    try {
      console.log(`🌐 Fetching Reddit data for: r/${subreddit}...`);
      const response = await fetch(`https://www.reddit.com/r/${subreddit}/hot.json?limit=5`);
      
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      const data = await response.json();
      
      const posts = data.data.children.map((post) => ({
        title: post.data.title,
        url: post.data.url,
        score: post.data.score,
      }));

      // ❌ ده الغلط: بترجع مصفوفة مباشرة
      // return posts; 

      // ✅ ده الصح: لفها جوه Object
      return { posts: posts }; 

    } catch (error) {
      console.error("Tool Error:", error);
      return { error: `Could not fetch posts from r/${subreddit}` };
    }
  },
};