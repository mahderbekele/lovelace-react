const baseUrl = process.env.REACT_APP_BASE_URL;

const fetchUserProfile= async ()=>{
    try {
        const response=  await fetch(`${baseUrl}/users`);
          if (!response.ok){
                throw new Error(`Something went wrong: ${response.status}`)
            }
             const result = await response.json();
            return result?.users;
    }catch (error){
            throw new Error(error.message ?? "Oops an error occured");
        }

};