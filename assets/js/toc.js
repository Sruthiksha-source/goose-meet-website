// Fills the "On this page" list from the page's h2 and h3 headings.
(function () {
  var toc = document.querySelector('.toc');
  var heads = document.querySelectorAll('.body h2[id], .body h3[id]');
  if (!toc || heads.length < 2) return;
  var title = document.createElement('p');
  title.textContent = 'On this page';
  var list = document.createElement('ul');
  heads.forEach(function (h) {
    var li = document.createElement('li'), a = document.createElement('a');
    li.className = h.tagName.toLowerCase();
    a.href = '#' + h.id;
    a.textContent = h.textContent;
    li.appendChild(a);
    list.appendChild(li);
  });
  toc.append(title, list);
})();
