import { AirdropScanner } from './scanner';
import { AirdropAnalyzer } from './analyzer';
import { TransactionExecutor } from './executor';
import { TelegramNotifier } from './notifier';
import { Database } from './database';

class AirdropHunterBot {
  private scanner: AirdropScanner;
  private analyzer: AirdropAnalyzer;
  private executor: TransactionExecutor;
  private notifier: TelegramNotifier;
  private db: Database;

  constructor() {
    this.scanner = new AirdropScanner();
    this.analyzer = new AirdropAnalyzer();
    this.executor = new TransactionExecutor();
    this.notifier = new TelegramNotifier();
    this.db = new Database();
  }

  async start() {
    console.log('[*] Airdrop Hunter Bot starting...');
    
    // Scan for new airdrops
    const airdrops = await this.scanner.scan();
    console.log(`[*] Found ${airdrops.length} potential airdrops`);

    // Analyze with AI
    for (const airdrop of airdrops) {
      const analysis = await this.analyzer.analyze(airdrop);
      
      if (analysis.isLegit && analysis.roi > 0.5) {
        console.log(`[✓] Legitimate airdrop: ${airdrop.name} (ROI: ${analysis.roi})`);
        
        // Execute claim
        const tx = await this.executor.claim(airdrop);
        
        if (tx.success) {
          await this.db.recordClaim(airdrop, tx);
          await this.notifier.notify(`✓ Claimed ${airdrop.name}: ${tx.amount} ${tx.token}`);
        }
      }
    }
  }
}

const bot = new AirdropHunterBot();
bot.start().catch(console.error);
