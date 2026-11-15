import conf from "../conf.js";
import { Client, Account, ID } from "apperite";

export class AuthService{
    Client = new Client();
    account;

    constructor() {
        this.Client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.account = new Account(this.Client)
    }
    // signup method
    async createAccount({email, password, name}){
        try{
            const userAccount = await this.account.create
            (ID.unique(), email, password, name);
            if(userAccount){
                return this.login({email, password});
            }else{
                return userAccount;
            }
        }catch (error){
            throw error;
        }
    }
    // if exist then login your account (login method)
    async login({email, password}){
        try{
            return await this.account.createEmailSession
            (email, password);
        }catch (error){
            throw error;
        }
    }
    // check are you logged in or not 
    async getCurrentUser(){
        try {
            return await this.account.get();
        }catch(error){
            console.log("Appwrite service :: getCurrentUser :: error", error);
        }
        return null;
    }
    // logout method 
    async logout(){
        try{
            await this.account.deleteSessions();
        }catch (error){
            console.log("Appwrite service :: logout :: error",error);
        }
    }

}
const AuthService = new AuthService();

export default AuthService