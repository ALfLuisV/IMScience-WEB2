export class News {
    constructor(id, title, content, image, createdAt, updatedAt, authorId) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.image = image;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.authorId = authorId;
    }

    static create(id, title, content, image, createdAt, updatedAt, authorId) {
        return new News(id, title, content, image, createdAt, updatedAt, authorId);
    }

    updateContent(title, content, image) {
        this.title = title;
        this.content = content;
        this.image = image;
        this.updatedAt = new Date();
    }

    setAuthor(authorId) {
        this.authorId = authorId;
    }

    getId() {
        return this.id;
    }

    getTitle() {
        return this.title;
    }

    getContent() {
        return this.content;
    }

    getImage() {
        return this.image;
    }

    getCreatedAt() {
        return this.createdAt;
    }

    getUpdatedAt() {
        return this.updatedAt;
    }

    getAuthorId() {
        return this.authorId;
    }
}