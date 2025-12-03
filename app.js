import puppeteer from "puppeteer";
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
async function Quotes() {
  const browser = await puppeteer.launch({
    headless: false,
    args: ["--disable-notifications"],
  });

  const page = await browser.newPage();

  await page.goto("https://quotes.toscrape.com/js/");

  await page.waitForSelector(".quote");

  const allQuotes = [];

  for (let i = 1; i <= 10; i++) {
    console.log("Sahifa " + i);

    const quotes = await page.evaluate(() => {
      const results = [];

      const quoteList = document.querySelectorAll(".quote");

      for (let q of quoteList) {
        const text = q.querySelector(".text").innerText;
        const author = q.querySelector(".author").innerText;
        const tagElements = q.querySelectorAll(".tag");

        const tags = [];
        for (let tag of tagElements) {
          tags.push(tag.innerText);
        }

        results.push({
          text: text,
          author: author,
          tags: tags,
        });
      }

      return results;
    });

    for (let quote of quotes) {
      allQuotes.push(quote);
    }

    const nextBtn = await page.$(".next > a");

    if (nextBtn) {
      await nextBtn.click();
      await page.waitForSelector(".quote");
      await delay(2000);
    }
  }

  console.log("JAMI: ", allQuotes.length);

  for (let i = 0; i < allQuotes.length; i++) {
    console.log("Quote " + (i + 1));
    console.log(allQuotes[i]);
  }

  //  await browser.close();
}

Quotes();
