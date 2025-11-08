const crypto=require("crypto")

// const input="100xdevs"

// const hash=crypto.createHash('sha256').update(input).digest('hex')
// console.log(hash)

// Find the hash that hasve 5 zeroes in the starting

// function findHash(n){
//     let input=0;
//     while(true){
//         const inputstr=input.toString();
//         const hash=crypto.createHash('sha256').update(inputstr).digest('hex');
//         if(hash.startsWith(n)){
//             return {inputstr:inputstr,hash:hash};
//         }
//         input++;
//     }
// }

// const ans=findHash('00000')
// console.log("Input str",ans.inputstr)
// console.log("Hash value",ans.hash)


// Find the Nonce of given string in which hash have 5 zeroes in starting
// String 100xdevs
function findHash(n){
    let input=0;
    while(true){
        const inputstr="Manoj => Dev | Rs 50000000000000"+input.toString();
        const hash=crypto.createHash('sha256').update(inputstr).digest('hex');
        if(hash.startsWith(n)){
            return {nonce:input,hash,inputstr};
        }
        input++;
    }
}

const ans=findHash('00000')

console.log("Input str",ans.inputstr)
console.log("Nonce str",ans.nonce)
console.log("Hash value",ans.hash)