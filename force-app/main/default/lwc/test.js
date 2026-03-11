function myfunction(){
    //alert('hello woeld');
}
myfunction();

//destractive assignment
const person = {
    name: 'John',
    age: 30,
    city: 'New York'

};

const {name,age} =  person;
console.log(name);
console.log(age);

// promises

const myPromise = new Promise((resolve, reject) =>{

    if(true){
        resolve('Promise resolved successfully');
    }else{
        reject('Promise rejected');
    }   
})
myPromise 
    .then(result => 
        {console.log(result)
        })
    .catch(error => console.log(error));


    function fetchvalue(){
        return new Promise((resolve,reject) =>{
            if(true){
                resolve('value fetched successfully');
            }else{
                reject('Failed to fetch value');   
            }
        })
    }
    fetchvalue() 
    .then(result => console.log(result))
    .catch(error => console.log(error));

    /// adding this line for testing purpose