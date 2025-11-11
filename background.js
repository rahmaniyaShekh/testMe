chrome.runtime.onMessage.addListener(async (message, sender, sendResponse) => {
  if (message.action === 'getSubjectName888445684') {
    chrome.storage.local.get(["subject-name-saved-in-local-8855997766441589"], (result) => {
      const subject = result["subject-name-saved-in-local-8855997766441589"] || [];
      if (Object.keys(subject).length > 0) {
        let subjectName = subject[0].subjectName;
        sendResponseToActiveTab(subjectName);
      }
    });
  } else if (message.action === "setSubject549863215478963632154") {
    saveUserCredential(message.subjectName);
    sendResponse();
  }
});

function sendResponseToActiveTab(subjectName) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs.length === 0) {
        console.error("No active tab found.");
        return;
    }
    const activeTab = tabs[0];
    console.log("Sending subject name to active tab:", subjectName);
    chrome.tabs.sendMessage(activeTab.id, { action: "getSubjectNameResponse562797410578671", subjectName: subjectName })
  });
}

function saveUserCredential(subjectName) {
  const subject = {
    subjectName: subjectName
  }
  const totalSubject = [];
  totalSubject.push(subject);
  chrome.storage.local.set({ ["subject-name-saved-in-local-8855997766441589"]: totalSubject }, () => {
    //console.log("user credential is saved with user: ", userObj);
  });
}