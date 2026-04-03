
function verif() {
  mr = document.getElementById("mr").checked;
  md = document.getElementById("md").checked;
  cin = document.getElementById("cin").value;
  dt = document.getElementById("dt").value;
  nom = document.getElementById("nom").value;
  k = document.getElementById("k").checked;
  p = document.getElementById("p").checked;
  accepte = document.getElementById("accepte").checked;
  


  if (!mr && !md) {
    alert("le choix du genre est obligatoire ");
    return false;
  }
  if (cin.length != 8 || isNaN(cin)) {
    alert("Le CIN doit être une chaîne numérique de taille 8");
    return false;
  }
  if (dt[2] != "/" || dt[5] != "/") {
    alert("verifier date");
    j=dt.substring(0,2);
    m=dt.substring(3,5);
    j=Number(j)
    m=Number(m)
    a=Number(a)
    if (isNaN(j) || isNaN(m) || isNaN(a) || j<1 || j>31 || m<1 || m>12 || a<2023 ) {
      alert("la date doit être au format jj/mm/aaaa");
      return false;
      }
    }
    if (nom.length < 10) {
      alert("Le nom doit contenir au moins 10 caractères");
      return false;
    }
    if (!p && !k) {
    alert("le choix est obligatoire ");
    return false;
  }
  if (!accepte) {
    alert("Vous devez accepter les termes et conditions générales");
    return false;
  }
    let random = Math.floor(Math.random() * 10);
  let firstChar = nom.charAt(0);
  let lastChar = nom.charAt(nom.length - 1);
  let ascii = cin.charCodeAt(0);
  let pos = nom.lastIndexOf(" ");

  let password = random + firstChar + lastChar + ascii + pos;

  alert("Mot de passe généré : " + password);

  return true;
  
}
function facture() {
  let qteAcer = document.getElementById("inputAcer").value;
  let qteHp = document.getElementById("inputHp").value;

  if (qteAcer === "" || qteHp === "") {
    alert("Les quantités ne doivent pas être vides");
    return false;
  }

  if (isNaN(qteAcer) || isNaN(qteHp) || qteAcer % 1 !== 0 || qteHp % 1 !== 0) {
    alert("Les quantités doivent être des entiers");
    return false;
  }

  qteAcer = Number(qteAcer);
  qteHp = Number(qteHp);

  const prixAcer = 1850;
  const prixHp = 1700;

  const totalAcer = qteAcer * prixAcer;
  const totalHp = qteHp * prixHp;
  const totalGeneral = totalAcer + totalHp;

  
  document.getElementById("qteAcer").innerHTML = qteAcer;
  document.getElementById("totalAcer").innerHTML = totalAcer + " DT";

  document.getElementById("qteHp").innerHTML = qteHp;
  document.getElementById("totalHp").innerHTML = totalHp + " DT";

  document.getElementById("totalQuantite").textContent = qteAcer + qteHp; 
  document.getElementById("totalPrix").textContent = totalGeneral + " DT";
}
