import { PrismaClient } from '../../../generated/prisma/index.js'

const prisma = new PrismaClient()

class NewsRepository {

    async addNews(news){
        try{
            const newNews = await prisma.news.create({
                data: {
                    tittle: news.tittle,
                    content: news.description,
                    data: news.date,
                    tags: news.tags,
                }
            })
            return newNews
        } catch (error){
            console.log("Erro ao cadastrar noticia " + error);
        }
    }

    async getNews(){
        try{
            const newsList = await prisma.news.findMany();
            return newsList;
        } catch (e){
            throw new Error(`Erro ao buscar eventos internos: ${e.message}`);
        }
    }
}

export default NewsRepository;