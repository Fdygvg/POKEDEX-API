


const image = document.querySelector('.red')

const inputBox = document.querySelector('.inputBox')
const title= document.querySelector('.catchPhrase')
const searchBtn = document.querySelector('.searchBtn')


console.log('searchBtn:', searchBtn);
console.log('inputBox:', inputBox);
console.log('image:', image);


const pokemonGen = async () => {
   try {
      const userInput = inputBox.value.toLowerCase()
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${userInput}`, {
         method: 'GET',
         headers: {'Content-Type': "application/json"}
      });
      if(!response.ok){
         throw new Error('Invalid PokeMon NAME');
         
      }
      const data = await response.json()
      console.log(data)
      image.src = data.sprites.front_default;
      title.innerText = 'Gotta catch  EM all!';
      
      
   } catch (error) {
      console.error(error)
      title.innerText = 'Invalid PokeMon Name';
   }
   console.log("Btn was clicked")
};

searchBtn.addEventListener('click', pokemonGen)