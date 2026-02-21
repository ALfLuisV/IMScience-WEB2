import { News } from "../../entities/news.js";


//utilizado para implementaão das regras de negócio da aplicação
class NewsService {
    constructor(newsRepository) {
        this.newsRepository = newsRepository;
    }

    async getNews() {
        try {
            let newsData = await this.newsRepository.getNews();
            for (var e of newsData) {
                e.data = this.formatLocalDate(e.data);
            }
            return newsData;
        } catch (error) {
            console.lo("erro ao buscar noticias" + error);
        }
    }

    async setNews(news) {
        try {
            let newsData = await this.newsRepository.addNews(news);
            return newsData
        } catch (error) {
            console.log("erro ao setar hash no bd (service)" + error);
        }
    }

    formatLocalDate(isoDateString) {
        const date = new Date(isoDateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${day}/${month}/${year} ${hours}:${minutes}`;
    }

}



export default NewsService;


