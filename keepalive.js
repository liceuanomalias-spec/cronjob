const puppeteer = require('puppeteer');

const URL_ALVO = 'https://emergentagent.com';

async function executarClique() {
  console.log(`[${new Date().toLocaleTimeString()}] Executando cron job...`);
  
  const browser = await puppeteer.launch({ 
    headless: true,
    args: [
      '--no-sandbox', 
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu'
    ] 
  });
  
  const page = await browser.newPage();

  try {
    await page.goto(URL_ALVO, { waitUntil: 'networkidle2', timeout: 60000 });

    const clicado = await page.evaluate(() => {
      const botoes = Array.from(document.querySelectorAll('button, a, input[type="button"]'));
      const botaoAlvo = botoes.find(el => el.textContent.toLowerCase().includes('wake up servers'));
      
      if (botaoAlvo) {
        botaoAlvo.click();
        return true;
      }
      return false;
    });

    if (clicado) {
      console.log('Sucesso: Botão clicado.');
    } else {
      console.log('Aviso: Botão não encontrado.');
    }

  } catch (error) {
    console.error('Erro na execução:', error.message);
    process.exit(1); // Indica erro ao sistema
  } finally {
    await browser.close();
    console.log('Sessão encerrada.');
    process.exit(0); // Termina o script com sucesso
  }
}

// Executa apenas uma vez
executarClique();
