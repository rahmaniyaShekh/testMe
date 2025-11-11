document.getElementById('submitBtn').addEventListener('click', () => {
  submitBtnClicked();
});

chrome.storage.local.get(["subject-name-saved-in-local-8855997766441589"], (result) => {
  const userObject = result["subject-name-saved-in-local-8855997766441589"] || [];
  if (Object.keys(userObject).length > 0) {
    dataSaved(userObject[0].subjectName);
  }
});

function submitBtnClicked()  {
  const subjectName = document.getElementById('subject-name').value;
  const message = {
    action: "setSubject549863215478963632154",
    subjectName: subjectName
  }
  chrome.runtime.sendMessage(message, function() {
    if (!chrome.runtime.lastError) {
      dataSaved(subjectName);
    } else {
      console.log(chrome.runtime.lastError, "Error at line 22");
    }
  });
}

function dataSaved(subjectName) {
  document.getElementById('user-credential').innerHTML = `
  <div class="container-for-img">
    <img class="form-submitted-img-class" src="form_submitted.svg">
  </div>
  <div class="container-for-text" id = "container-for-text">
    <div class="container-for-submitted-text">
      <p>Your Subject is saved</p>
      <p> ` + subjectName + ` </p>
    </div>
  </div>`;
  const editBtn = document.createElement('div');
  editBtn.id = 'editText';
  editBtn.classList.add('edit-text');
  editBtn.innerText = 'Edit';
  editBtn.addEventListener('click', () => {
    document.getElementById('user-credential').innerHTML = `
    <input type="text" id="subject-name" name="subject-name" placeholder="Subject Name" />`;

    const submitBtn = document.createElement('div');
    submitBtn.id = 'submitBtn';
    submitBtn.classList.add('submit-btn');
    submitBtn.innerText = 'Submit';
    submitBtn.addEventListener('click', () => {
      submitBtnClicked();
    });
    document.getElementById('user-credential').appendChild(submitBtn);
  });
  document.getElementById('container-for-text').appendChild(editBtn);
}
