// Récupérer les élément du DOM
const input = document.querySelector('input')
const btn = document.querySelector('button')
const h2 = document.querySelector('h4')

btn.addEventListener('click' , ()=>{
    if(input.value === ''){
        alert('Date incorrecte !')
        return
    }

    const naissance = new Date(input.value)
    const millisecondeEcoule = Date.now() - naissance

    if(millisecondeEcoule < 0){
        h2.innerText = "Cette Date n'est pas encore arrivée"
        return
    }

    // En moyenne un an = 365.25 jours = 31 557 600 000 ms
    const millisecondeAnnee = 31557600000

    const calculFinal = Math.floor(millisecondeEcoule / millisecondeAnnee)

    // Gestion du singulier/pluriel pour l'âge
    if(calculFinal === 1 || calculFinal === 0){
        h2.innerText = "Vous avez " + calculFinal + " an"
    }else{
        h2.innerText = "Vous avez " + calculFinal + " ans"
    }
})