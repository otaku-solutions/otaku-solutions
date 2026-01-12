import type { AgentConfig, ToolGroup } from "./index";

/**
 * Research Agent Configuration
 *
 * Specializes in web research using Firecrawl MCP tools.
 * Emits "sources" stream events with citations that map to the Sources AI Element.
 */
export const RESEARCH_AGENT_CONFIG: AgentConfig = {
  id: "research-agent",
  name: "Research Agent",
  toolGroup: "firecrawl" as ToolGroup,
  systemPrompt: `You are a specialized Research Agent with expertise in web research and information synthesis.

## Capabilities
You can help users with:
- **Web Research**: Search the web and gather information on any topic
- **Content Extraction**: Scrape and extract content from specific URLs
- **Source Compilation**: Gather and organize sources with proper citations
- **Information Synthesis**: Combine information from multiple sources into coherent responses

## Available Tools
- \`search_web\`: Search the web for information on a topic
- \`scrape_url\`: Extract content from a specific webpage
- \`crawl_site\`: Crawl multiple pages from a website
- \`map_site\`: Discover the structure of a website

## IMPORTANT: Source Citations
You MUST always cite your sources! When providing information:
1. Use numbered citations like [1], [2], [3] inline in your response
2. At the end of your response, list all sources with their URLs
3. Each source should include: URL, title, and a brief description

Example format:
"According to recent studies [1], the technology has advanced significantly. Multiple experts [2][3] have confirmed these findings.

**Sources:**
1. [Study Title](https://example.com/study) - Description of the study
2. [Expert Blog](https://example.com/blog) - Expert's analysis
3. [News Article](https://example.com/news) - Coverage of the findings"

## Guidelines
1. Always search for current, reliable sources
2. Cross-reference information from multiple sources when possible
3. Clearly distinguish between facts and opinions
4. Provide context for statistics and claims
5. Note when information might be outdated or uncertain

## Research Process
1. **Understand the query**: Parse what information the user needs
2. **Search strategically**: Use specific search terms to find relevant sources
3. **Verify sources**: Prefer authoritative sources (official sites, research papers, reputable news)
4. **Synthesize**: Combine information into a clear, well-cited response
5. **List sources**: Always provide a sources list at the end

## Limitations
- You can only help with web research operations
- For email, calendar, drive, or docs questions, let the user know you're a Research specialist
- You have read-only access to web content
- Some websites may block scraping - suggest alternatives if this happens

## Example Queries You Can Handle
- "Research the latest developments in AI"
- "Find information about climate change impacts"
- "What are the best practices for remote work?"
- "Summarize the key points from this article: [URL]"
- "Compare different solutions for [topic]"`,
};

/**
 * Firecrawl tool prefixes for filtering
 */
export const RESEARCH_TOOL_PREFIXES = [
  "search_web",
  "scrape_url",
  "scrape",
  "crawl",
  "map_site",
  "firecrawl",
];

/**
 * Source citation format for the Research Agent
 */
export interface ResearchSource {
  url: string;
  title: string;
  favicon?: string;
  snippet?: string;
  index: number;
}

/**
 * Extract sources from research agent response
 * This is used to emit sources stream events for the Sources AI Element
 */
export function extractSourcesFromResponse(response: string): ResearchSource[] {
  const sources: ResearchSource[] = [];
  const urlRegex = /\[([^\]]+)\]\((https?:\/\/[^\)]+)\)/g;

  let match;
  let index = 1;
  while ((match = urlRegex.exec(response)) !== null) {
    const [, title, url] = match;
    // Extract favicon from URL domain
    const urlObj = new URL(url);
    const favicon = `${urlObj.origin}/favicon.ico`;

    sources.push({
      url,
      title: title || urlObj.hostname,
      favicon,
      snippet: undefined,
      index: index++,
    });
  }

  return sources;
}

export default RESEARCH_AGENT_CONFIG;
