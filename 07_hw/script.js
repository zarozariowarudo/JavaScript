class PrintMachine
{
    constructor(font, color, font_family)
    {
        this.font = font;
        this.color = color;
        this.font_family = font_family;
    }

    print(text)
    {
        let div = document.getElementById("PrintMachine");

        const style = `font: ${this.font}; color: ${this.color}; font-family: ${this.font_family}`;

        div.innerHTML += `<p style="${style}">${text}</p>`;
    }
}

class News
{
    setNew(textN, textT, tags)
    {
        this.textN = textN;
        this.textT = textT;
        this.tags = tags;
    }
    setDate(day, year, month)
    {
        const d = Math.floor((new Date() - new Date(year, month - 1, day)) / 86400000); 
        this.date = d < 1 ? "Today" : d < 7 ? `${d} days ago` : `${day}:${month}:${year}`;
    }
    render()
    {
        const div = document.getElementById("News");
        div.innerHTML = `
        <h2>${this.textN}</h2>
        <p>${this.date}</p>
        <p>${this.textT}</p>
        <p>${this.tag}</p>
        ` 
    }
}

class News2
{
    constructor(news)
    {
        this.news = news;
    }
    get numNews() { return this.news.length; };

    printNews()
    {
        let div = document.getElementById("News2");
        div.innerHTML = `<p>${news}</p>`;
    }

    addNews(nnew)
    {
        this.news.append(nnews);
    }

    deleteLast()
    {
        this.news.pop();
    }
}

const print1 = new PrintMachine(20, "black", "'Courier New', Courier, monospace");
print1.print("Hello");

const post = new News;
post.setNew("A cat ate a mouse", "sdfsjkfskfsffmk", ["cat", "mouse"]);
post.setDate(8, 12, 2026);
post.render();