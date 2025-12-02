(function () {
    const avatarEl = document.getElementById("avatar");
  
    function setEmotion(emotion) {
      const conf = (window.emotionMap && window.emotionMap[emotion]) || window.emotionMap.neutral;
      avatarEl.className = conf.className;
      avatarEl.textContent = conf.emoji;
    }
  
    function setTalking(isTalking) {
      if (isTalking) {
        avatarEl.classList.add("talking");
      } else {
        avatarEl.classList.remove("talking");
      }
    }
  
    window.Avatar = {
      setEmotion,
      setTalking,
    };
  })();
  