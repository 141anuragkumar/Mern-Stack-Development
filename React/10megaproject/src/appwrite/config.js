// Here, present all of the configuration related to project 
import conf from "../conf.js";
import { Client, Databases, ID, Storage, Query  } from "apperite";

export class Service{
    client = new Client();
    databases;
    bucket;
    constructor(){
        this.client
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }

    // create/store post
    async createPost({title, slug, content, featuredImage, status, userId}){
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,//slug is a url formate that contains in lower form like this - learn-something-new in proper => https://example.com/blog/learn-something-new (basocally it is a url readable name in the page )
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId,
                }
            )
        }catch (error){
            console.log("Appwrite service :: createPost :: error", error);
        }

    }

    // update post 
    async updatePost(slug, {slug, content, featuredImage, status}){
        try {
            return await this.databases.updateDocument(
                conf.apperiteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                }
            )
        }catch(error){
            console.log("Appwrite service :: updatePost :: error", error);
        }
    }

    // delete 
    async deletePost(slug){
        try {
            await this.databases.deleteDocument(
                conf.apperiteDatabaseId,
                conf.appwriteCollectionId,
                slug,
            )
            return true
        }catch(error){
            console.log("Appwrite service :: updatePost :: error", error);
            return false
        }
    }

    // if we single post took 

    async getPost(slug){
       try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            )
        }catch (error){
            console.log("Appwrite service :: updatePost :: error", error);
            return false
        } 
    }

    // if we took all the active posts 
    async getPosts(queries = [Query.equal("status","active")]){
        try{
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                queries,
        )
        }catch (error){
            console.log("apperite service :: updatePost :: error",error);
            
        }
    } 

    // file upload services
    async uploadFile(file){
        try {
            return await this.bucket.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file
            )

        }catch (error){
            console.log("appwrite services :: updatePost :: error", error);
            return false
            
        }
    }

    // delete service  
    async deleteFile (fileId){
        try{
            await this.bucket.deleteFile(
                conf.appwriteBucketId,
                fileId
            )
            return true

        }catch(error){
            console.log("appwrite service :: deleteFile :: error", error);
            return false
            
        }
    }

    // file preview 
    getFilePreview(fileId){
        return this.bucket.getFilePreview(
            conf.appwriteBucketId,
            fileId
        )
    }

}

const service = new service()
export default service