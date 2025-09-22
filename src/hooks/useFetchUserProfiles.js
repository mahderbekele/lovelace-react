import { useEffect,useState } from "react";
import {fetchUserProfiles} from "../utils/fetchUserProfiles.js"

export const useFetchUserProfiles =() =>{
     const [userProfiles,setUserProfiles]  = useState([]);
    const [loading, setLoading]= useState(false);
    const [error, setError] = useState(null);

      const userProfilesData = async () =>{
        try{
            setLoading(true)
            const response = await fetchUserProfiles()
            // if (!response.ok){
            //     setLoading(false)
            //     throw new Error(`Something went wrong: ${response.status}`)
            // }
            // const result = await response.json();
            // setUserProfiles(response);
            // return result;
        } catch (error){
            setError(error.message ?? 'Oops an error occured');
        }
        finally{
            setLoading(false);
        }
    };


    console.log({UserProfiles})
    useEffect (() => {
        // async function userProfilesData(){
        // const users = await userProfilesData()
        // console.log(users);
        // setUserProfiles(users?.users)
        (async()=>{
            await userProfilesData();
        })()
        },
        // userProfilesData()
     [])

     return (loading, error, userProfiles)

};