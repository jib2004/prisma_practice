import { PrismaClient } from './generated/prisma/index.js'
// import {PrismaClient} from '@prisma/client'

export const prisma = new PrismaClient() // Enable query logging for debugging purposes
// Instantiate the Prisma Client with query logging enabled
//const prisma = new PrismaClient({log: ['query']})
// async function main() {
//     //write your Prisma Client queries here

//     // await prisma.user.deleteMany() // Delete all existing users to avoid unique constraint violations

//     //createMany
//     // const users =  await prisma.user.createMany({
//     //     data:[
//     //         {name:'Obasa Ajibola',email:'obasaajibola@test.com',age:19},
//     //         {name:'Ajibola Obasa',email:'obasaajibola@test1.com',age:20},
//     //         {name:'Ajibola',email:'obasaajibola@test2.com',age:21},
//     //     ],
//     //     skipDuplicates:true // Skip records that would violate unique constraints
    
//     // })

//     // const user = await prisma.user.create({
//     //     data: {
//     //         name: 'Obasa Ajibola',
//     //         email: 'obasaajibola@test.com',
//     //         age: 19,
//     //         userPreference:{
//     //             create:{
//     //                 emailUpdates:true,
//     //             }
//     //         }
//     //     },
//     //     // include:{
//     //     //     userPreference:true // Include preferences in the returned user object
//     //     // },
//     //     // select:{
//     //     //   name:true,
//     //     //   id:true
//     //     // }

//     // })
 
   
//     // const user = await prisma.user.findUnique({//Always find by unique field and only one returned must have unique constraint
//     //   where:{
//     //     // email:'obasaajibola@test1.com'
//     //     age_name:{
//     //         age:20,
//     //         name:'Ajibola Obasa'
//     //     }
//     //   }
//     // })

//     //   const user = await prisma.user.findFirst({//Find first matching record, can use non-unique fields
//     //   where:{
//     //     name:'Ajibola'
//     //   }
//     // })

//     // const users = await prisma.user.findMany({//Find first matching record, can use non-unique fields
//     //   where:{
//     //     // name:'Ajibola'
//     //     // name:{
        
//     //       // notIn:['Ajibola','Obasa Ajibola']
//     //       // gt:'A', // Greater than 'A' (lexicographically)
//     //       // gte:'A', // Greater than or equal to 'A'
//     //       // lt:'B', // Less than 'B'
//     //       // lte:'B', // Less than or equal to 'B'
//     //       //in:['Ajibola','Obasa Ajibola'] // Name is either 'Ajibola' or 'Obasa Ajibola'
//     //       // not:'Ajibola', // Not equal to 'Ajibola'
//     //       // equals:'Ajibola' // Case-sensitive exact match
//     //       // contains:'Obasa' // Case-sensitive substring match
//     //       //startsWith:'Aji', // Case-sensitive prefix match
//     //       // endsWith:'Obasa' // Case-sensitive suffix match
//     //       // mode:'insensitive' // Case-insensitive matching for the above filters
//     //     // }

//     //     // AND:[
//     //     //   {age:{gte:19}},
//     //     //   {age:{lte:20}},
//     //     //   {name:{contains:'Obasa'}}
//     //     // ]

//     //     // OR:[
//     //     //   {age:{gte:19}},
//     //     //   {name:{contains:'Obasa'}}
//     //     // ]

//     //     // NOT:[
//     //     //   {age:{gte:19}},
//     //     //   {name:{startsWith:'Obasa'}}
//     //     // ]

//     //     posts:{
//     //     //   every:{ 
//     //     //     // every, some, none
//     //     //     // published:true
//     //     //     title:{
//     //     //       equals:'My first post'
//     //     //     }
//     //     // }
//     //   // none:{
//     //   //   title:'test'
//     //   // }
      
//     //   some:{
//     //     title:{
//     //       contains:'first'
//     //     }
//     //   }
//     //   }

//     //   },
//     //   // distinct:['age',"name"], // Get users with distinct ages regardless of other fields
//     //   // orderBy:{age:'asc'}, // Order results by age in ascending order
//     //   // take:2, // Limit results to 2 users can be negative to take from the end and is used for pagination
//     //   // skip:1 // Skip the first user in the result set, useful for pagination

//     // })

//     const user = await prisma.user.update({
//       where:{
//         email:'obasaajibola@test1.com'
//       },
//       data:{
//         name:'Wonder Bot',
//         age:{
//           increment:5 //increment, decrement, multiply, divide
//         },userPreference:{
//           // create:{
//           //   emailUpdates:true
//           // }
//           connect:{//To connect already existing preference
//             id:''//Connect existing preference by ID
//           },
//           // disconnect:{//To disconnect already existing preference
//           //   id:''//Disconnect existing preference by ID
//           // },

//         }
//       }
//     })

//     // const user = await prisma.user.updateMany({
//     //   where:{
//     //     email:'obasaajibola@test1.com'
//     //   },
//     //   data:{
//     //     name:'Wonder Bot',
//     //   }
//     // })
//     //  console.log(user)
    

  

// }

// main()
//   .catch((e) => {
//     console.error(e.message)
//   })
//   .finally(async () => {
//     await prisma.$disconnect() // Disconnect the Prisma Client at the end of the script execution to prevent open handles
//   })