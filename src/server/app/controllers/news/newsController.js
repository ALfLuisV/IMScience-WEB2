import NewsService from '../../services/news/newsService.js';
import NewsRepository from '../../repositories/news/newsRepository.js';


const newsRepository = new NewsRepository();
const newsService = new NewsService(newsRepository);

class NewsController {
    async getNews(req, res) {
        try {
            let newsData = await newsService.getNews();

            res.status(200).json({
                success: true,
                message: 'Busca realizada com sucesso',
                newsData: newsData,
            });
        } catch (error) {
            console.error('Erro ao buscar dados:', error);
            res.status(400).json({
                success: false,
                message: 'Falha na busca',
                error: error.message
            });
        }
    } 

    async addNews(req, res){
        try{
            let news = req.body;

            let newsData = await newsService.setNews(news)
            res.status(200).json({
                success: true,
                message: 'Evento adicionado com sucesso',
                eventData: newsData,
            });
        } catch (e){
            console.error('Erro ao adicionar noticia:', error);
            res.status(400).json({
                success: false,
                message: 'Falha na operação',
                error: error.message
            });
        }
    }
}

export default NewsController;