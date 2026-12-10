(function () {
  var storageKey = "qabil-portfolio-adventure-v1";
  var questButtons = Array.prototype.slice.call(document.querySelectorAll(".adventure-quest"));
  var questDetails = Array.prototype.slice.call(document.querySelectorAll(".quest-details[data-quest-details]"));
  var xpDisplay = document.querySelector("#adventure-xp");
  var countDisplay = document.querySelector("#adventure-count");
  var percentDisplay = document.querySelector("#adventure-percent");
  var progressBar = document.querySelector(".exploration-progress__track");
  var progressFill = document.querySelector("#adventure-progress-fill");
  var achievement = document.querySelector("#portfolio-achievement");
  var achievementState = document.querySelector("#achievement-state");
  var storageStatus = document.querySelector("#adventure-storage-status");
  var resetButton = document.querySelector("#reset-adventure");
  var questIds = questButtons.map(function (button) {
    return button.getAttribute("data-quest");
  });
  var completedQuests = [];

  if (!questButtons.length || !xpDisplay || !countDisplay || !percentDisplay ||
      !progressBar || !progressFill || !achievement || !achievementState ||
      !storageStatus || !resetButton) {
    return;
  }

  function setStorageStatus(message) {
    storageStatus.textContent = message;
  }

  function loadProgress() {
    var savedProgress;

    try {
      savedProgress = window.localStorage.getItem(storageKey);
      if (!savedProgress) {
        return [];
      }

      var progress = JSON.parse(savedProgress);
      if (!progress || !Array.isArray(progress.completed)) {
        throw new Error("Saved adventure progress is invalid.");
      }

      return questIds.filter(function (questId) {
        return progress.completed.indexOf(questId) !== -1;
      });
    } catch (error) {
      setStorageStatus("Saved progress could not be loaded. Progress starts at zero for this visit.");
      return [];
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({
        completed: completedQuests
      }));
      setStorageStatus("Progress saved in this browser.");
    } catch (error) {
      setStorageStatus("Progress updated for this visit, but could not be saved in this browser.");
    }
  }

  function renderProgress() {
    var completedCount = completedQuests.length;
    var percent = completedCount * 25;

    xpDisplay.textContent = (completedCount * 25) + " XP";
    countDisplay.textContent = completedCount + " of 4 quests completed";
    percentDisplay.textContent = percent + "%";
    progressBar.setAttribute("aria-valuenow", String(percent));
    progressFill.style.width = percent + "%";
    achievement.classList.toggle("is-unlocked", completedCount === questIds.length);
    achievementState.textContent = completedCount === questIds.length
      ? "Unlocked"
      : "Locked · Complete all four quests";

    questButtons.forEach(function (button) {
      var isComplete = completedQuests.indexOf(button.getAttribute("data-quest")) !== -1;
      button.classList.toggle("is-complete", isComplete);
      button.querySelector(".adventure-quest__state").textContent = isComplete ? "Completed" : "Explore";
    });
  }

  function closeQuestDetails() {
    questButtons.forEach(function (button) {
      button.setAttribute("aria-expanded", "false");
    });
    questDetails.forEach(function (details) {
      details.hidden = true;
    });
  }

  function showQuest(questId) {
    var selectedButton = questButtons.find(function (button) {
      return button.getAttribute("data-quest") === questId;
    });
    var selectedDetails = questDetails.filter(function (details) {
      return details.getAttribute("data-quest-details") === questId;
    });

    if (!selectedButton || !selectedDetails.length) {
      return;
    }

    var wasExpanded = selectedButton.getAttribute("aria-expanded") === "true";
    closeQuestDetails();
    if (wasExpanded) {
      return;
    }

    selectedDetails.forEach(function (details) {
      details.hidden = false;
    });
    selectedButton.setAttribute("aria-expanded", "true");

    if (completedQuests.indexOf(questId) === -1) {
      completedQuests.push(questId);
      saveProgress();
      renderProgress();
    }

    selectedDetails[0].scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start"
    });
  }

  questButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      showQuest(button.getAttribute("data-quest"));
    });
  });

  resetButton.addEventListener("click", function () {
    completedQuests = [];
    closeQuestDetails();
    renderProgress();

    try {
      window.localStorage.removeItem(storageKey);
      setStorageStatus("Adventure reset. Progress will start fresh.");
    } catch (error) {
      setStorageStatus("Adventure reset for this visit, but saved progress could not be cleared.");
    }
  });

  completedQuests = loadProgress();
  closeQuestDetails();
  renderProgress();
})();
