import * as fs from 'fs';
import * as path from 'path';
import * as https from 'https';
import * as http from 'http';

const LOGOS_DIR = path.join(process.cwd(), 'public', 'integrations');

const LOGO_URLS: Record<string, string> = {
  // Airtable
  'airtable.svg': 'https://www.vectorlogo.zone/logos/airtable/airtable-icon.svg',

  // Make
  'make.svg': 'https://cdn.brandfetch.io/idVHU5hl7_/theme/dark/symbol.svg?c=1bxid64Mup7aczewSAYMX&t=1690469460472',

  // n8n
  'n8n.svg': 'https://cdn.brandfetch.io/idO6_6uqJ9/theme/dark/symbol.svg?c=1bxid64Mup7aczewSAYMX&t=1763457415601',

  // Tally - using brandfetch
  'tally.png': 'https://cdn.brandfetch.io/idJTn5fX4P/w/400/h/400/theme/dark/icon.jpeg?c=1bxid64Mup7aczewSAYMX&t=1758902021520',

  // GoHighLevel
  'gohighlevel.svg': 'https://cdn.brandfetch.io/gohighlevel.com/icon.svg',

  // Anthropic
  'anthropic.svg': 'https://upload.wikimedia.org/wikipedia/commons/7/78/Anthropic_logo.svg',

  // ChatGPT / OpenAI
  'openai.svg': 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg',

  // Gemini
  'gemini.svg': 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg',

  // Supabase
  'supabase.svg': 'https://raw.githubusercontent.com/supabase/supabase/master/packages/common/assets/images/supabase-logo-icon.svg',

  // Mastra
  'mastra.svg': 'https://mastra.ai/brand/logo.svg',

  // Perplexity
  'perplexity.svg': 'https://cdn.brandfetch.io/idNdawywEZ/theme/dark/logo.svg',

  // Slack
  'slack.svg': 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg',

  // Discord
  'discord.svg': 'https://static.cdnlogo.com/logos/d/43/discord.svg',
};

function downloadFile(url: string, destPath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;

    const request = protocol.get(url, (response) => {
      // Handle redirects
      if (response.statusCode === 301 || response.statusCode === 302) {
        const redirectUrl = response.headers.location;
        if (redirectUrl) {
          console.log(`  Redirecting to ${redirectUrl}`);
          downloadFile(redirectUrl, destPath).then(resolve).catch(reject);
          return;
        }
      }

      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download: ${response.statusCode}`));
        return;
      }

      const fileStream = fs.createWriteStream(destPath);
      response.pipe(fileStream);

      fileStream.on('finish', () => {
        fileStream.close();
        resolve();
      });

      fileStream.on('error', (err) => {
        fs.unlink(destPath, () => {});
        reject(err);
      });
    });

    request.on('error', (err) => {
      reject(err);
    });

    request.setTimeout(30000, () => {
      request.destroy();
      reject(new Error('Request timed out'));
    });
  });
}

async function main() {
  // Ensure directory exists
  if (!fs.existsSync(LOGOS_DIR)) {
    fs.mkdirSync(LOGOS_DIR, { recursive: true });
  }

  console.log('Downloading logos...\n');

  for (const [filename, url] of Object.entries(LOGO_URLS)) {
    const destPath = path.join(LOGOS_DIR, filename);
    console.log(`Downloading ${filename}...`);
    console.log(`  URL: ${url}`);

    try {
      await downloadFile(url, destPath);
      console.log(`  ✓ Saved to ${destPath}\n`);
    } catch (error) {
      console.log(`  ✗ Error: ${error}\n`);
    }
  }

  console.log('Done!');
}

main().catch(console.error);
