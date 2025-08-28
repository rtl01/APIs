async function PegaPersonagem() {
   
        const resposta1 = await fetch('https://dog.ceo/api/breeds/image/random');
        const resposta2 = await fetch('https://dog.ceo/api/breeds/image/random');

        (resposta1.status === 200 && resposta2.status === 200) 
            const objeto1 = await resposta1.json();
            const objeto2 = await resposta2.json();

            const imagem1 = document.getElementById("imagem1");
            const imagem2 = document.getElementById("imagem2");

            if (imagem1) imagem1.src = objeto1.message;
            if (imagem2) imagem2.src = objeto2.message;
        }
    
