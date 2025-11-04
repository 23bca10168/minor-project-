/* AUTH */
function openModal(f='login'){authModal.classList.add('active');switchForm(f);}
function closeModal(){authModal.classList.remove('active');}
function switchForm(t){['loginForm','registerForm','forgotForm'].forEach(f=>document.getElementById(f).style.display='none');document.getElementById(t+'Form').style.display='block';}
function registerUser(){
  const name=regName.value,email=regEmail.value,pass=regPass.value;
  if(!name||!email||!pass)return alert('Fill all fields');
  let users=JSON.parse(localStorage.getItem('users')||'[]');
  if(users.find(u=>u.email===email))return alert('User exists');
  users.push({name,email,pass});
  localStorage.setItem('users',JSON.stringify(users));
  alert('Registered!');
  switchForm('login');
}
function loginUser(){
  const email=loginEmail.value,pass=loginPassword.value;
  let users=JSON.parse(localStorage.getItem('users')||'[]');
  let u=users.find(x=>x.email===email&&x.pass===pass);
  if(!u)return alert('Invalid credentials');
  localStorage.setItem('loggedUser',JSON.stringify(u));
  document.querySelector('.hero').style.display='none';
  builder.style.display='block';
  closeModal();
}
function logoutUser(){localStorage.removeItem('loggedUser');location.reload();}
function resetPassword(){alert('Reset link sent (demo)');switchForm('login');}

/* BUILDER */
function openSec(id){
  document.querySelectorAll(".sec").forEach(s=>s.style.display="none");
  document.getElementById(id).style.display="block";
  document.querySelectorAll(".sidebar button").forEach(b=>b.classList.remove("active"));
  event.target.classList.add("active");
}
function updatePreview(){
  pvName.innerText=name.value||"Your Name";
  pvTitle.innerText=title.value||"Your Title";
  pvSummary.innerText=summary.value||"Short intro...";
  pvEmail.innerText=emailIn.value;
  pvPhone.innerText=phone.value;
  pvEdu.innerText=education.value;
  pvExp.innerText=experience.value;
  pvSkills.innerText=skillList.value;
  pvProj.innerText=projects.value;
  pvLinks.innerHTML=`<a>${linkedin.value}</a><br><a>${github.value}</a>`;
}
document.querySelectorAll("input,textarea").forEach(i=>i.addEventListener("input",updatePreview));
imgUpload.addEventListener("change",e=>{
  const file=e.target.files[0];
  if(!file)return;
  const r=new FileReader();
  r.onload=ev=>pvImg.src=ev.target.result;
  r.readAsDataURL(file);
});
function aiFill(){
  summary.value=`Motivated ${title.value||"developer"} skilled in full-stack development.`;
  education.value=`B.Tech CSE — 2021-2025`;
  experience.value=`Developer Intern — Created AI-powered dashboards.`;
  skillList.value=`HTML, CSS, JS, React, Node, SQL`;
  projects.value=`AI Resume Builder — Smart online resume creator.`;
  updatePreview();
}

/* TEMPLATE SWITCH */
function changeTemplate(){
  const t=templateSelect.value;
  resumePreview.className='preview '+t;
}

/* DOWNLOAD PDF */
function downloadPDF(){
  const resume=document.getElementById("resumePreview");
  html2pdf().set({
    margin:0,
    filename:'My_Resume.pdf',
    image:{type:'jpeg',quality:1},
    html2canvas:{scale:2,useCORS:true},
    jsPDF:{unit:'in',format:'a4',orientation:'portrait'}
  }).from(resume).save();
}
