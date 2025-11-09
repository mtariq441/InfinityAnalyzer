import axios from "axios";

export async function fetchSiteHTML(url: string): Promise<string> {
  try {
    // Ensure URL has protocol
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      url = "https://" + url;
    }

    const { data } = await axios.get(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; InfinitySEOAnalyzer/1.0; +https://seo-analyzer.com)",
      },
      timeout: 15000, // 15 second timeout
      maxRedirects: 5,
    });

    return data;
  } catch (error: any) {
    console.error("Error fetching site HTML:", error.message);
    
    if (error.code === "ENOTFOUND") {
      throw new Error("Website not found. Please check the URL and try again.");
    } else if (error.code === "ETIMEDOUT" || error.code === "ECONNABORTED") {
      throw new Error("Request timed out. The website took too long to respond.");
    } else if (error.response?.status === 403 || error.response?.status === 401) {
      throw new Error("Access denied. The website is blocking automated requests.");
    } else if (error.response?.status === 404) {
      throw new Error("Page not found (404). Please check the URL.");
    } else if (error.response?.status >= 500) {
      throw new Error("The website server is experiencing issues. Please try again later.");
    }
    
    throw new Error(`Failed to fetch website: ${error.message}`);
  }
}
