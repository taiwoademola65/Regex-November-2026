const nameRegex = /^[a-zA-Z]{3,}$/
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

// const checkName = nameRegex.test('as')

const checkName =()=>{

  const validated = nameRegex.test(userName.value)

  console.log(validated)

  if(!validated) {nameError.innerHTML = 'Invalid Name'}
  else{
    nameError.innerHTML =''
  } 

  return validated
}


const checkEmail =()=>{
  const validateEmail = emailRegex.test(userEmail.value.toLowerCase())
  if(!validateEmail){
    emailError.innerHTML = 'invalid Email'
  }else{
    emailError.innerHTML = ''
  }
  return validateEmail
}

const handleSubmit =()=>{
  if(!checkEmail() || !checkName()){


    alert('input not correctly filled')
  }else{
    alert('good to go')
  }
}

const dummyUsers = ['ade', 'ojo','oke', 'kunle','ige','ini','oni']




const search = ()=>{

  const userInput = 'oke'

  const searchRegex = new RegExp(userInput, 'gi')

  const searchResult = dummyUsers.filter((item, index)=> searchRegex.test(item))
  console.log(searchResult)




}
search()
