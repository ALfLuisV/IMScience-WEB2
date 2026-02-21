import Api from './app/api/api.js'
import AuthController from './app/controllers/auth/authController.js'
import UserController from './app/controllers/user/userController.js'
import MemberController from './app/controllers/member/memberController.js';
import EventController from './app/controllers/event/eventController.js';
import NewsControlller from './app/controllers/news/newsController.js'

function main() {
    const api = Api.build();
    
    // Configuração da API
    const HOST = 'localhost';
    const PORT = 7777;

    const authController = new AuthController();
    const userController = new UserController();
    const memberController = new MemberController();
    const eventController =  new EventController();
    const newsController = new NewsControlller();

    //*****************************LOGIN******************************************* */
    api.addPostRoute('/login', authController.authenticate.bind(authController), false);
    api.addGetRoute('/user/getUserInfo', userController.getUserData.bind(userController));
    api.addGetRoute('/user/checkLogin', userController.checkLogin.bind(userController));

    //*********************************CRUD MEMBROS**************************** */
    api.addPostRoute('/members/addMember', memberController.addMember.bind(memberController), true);
    api.addGetRoute('/members/getAllInternal', memberController.getInternalMember.bind(memberController));
    
    //*********************************CRUD EVENTOS**************************** */
    // api.addPostRoute('/events/addEvent', eventController.addMember.bind(eventController), true);
    // api.addGetRoute('/events/getAllevents', eventController.getInternalMember.bind(eventController));


    //*********************************CRUD NOTICIAS**************************** */
    api.addPostRoute('/news/addNews', newsController.addNews.bind(newsController), false);
    api.addGetRoute('/news/getNews', newsController.getNews.bind(newsController));

    // Iniciar o servidor após configurar todas as rotas
    api.start(PORT, HOST);



    console.log(`API configurada para: http://${HOST}:${PORT}`);
    console.log(`Endpoint de login: http://${HOST}:${PORT}/login`);
}

main();