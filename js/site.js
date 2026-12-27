/* Small, dependency-free interactions for Yudi Ruan's homepage. */
(function () {
    'use strict';

    var publications = Array.prototype.slice.call(
        document.querySelectorAll('#paper > .paper-container')
    );
    var filterButtons = Array.prototype.slice.call(
        document.querySelectorAll('.filters .filter')
    );

    function matches(paper, filter) {
        return filter === 'all' ||
            paper.getAttribute('data-categories').split(' ').indexOf(filter) !== -1;
    }

    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            var filter = button.getAttribute('data-filter');

            filterButtons.forEach(function (other) {
                other.setAttribute('aria-pressed', String(other === button));
            });

            publications.forEach(function (paper) {
                paper.hidden = !matches(paper, filter);
            });
        });
    });

    // Keep the visible counts in step with the actual publication list.
    filterButtons.forEach(function (button) {
        var count = button.querySelector('.count');
        if (count) {
            count.textContent = String(publications.filter(function (paper) {
                return matches(paper, button.getAttribute('data-filter'));
            }).length);
        }
    });

    // Load an animated preview only when the reader asks for it.
    document.querySelectorAll('img[data-gif]').forEach(function (img) {
        var still = img.getAttribute('src');
        var animated = img.getAttribute('data-gif');
        var button = document.createElement('button');

        button.type = 'button';
        button.className = 'gif-toggle';
        button.textContent = 'Play GIF';
        button.setAttribute('aria-label', 'Play animated preview: ' + img.alt);

        button.addEventListener('click', function () {
            var playing = button.getAttribute('aria-pressed') === 'true';
            img.setAttribute('src', playing ? still : animated);
            button.setAttribute('aria-pressed', String(!playing));
            button.textContent = playing ? 'Play GIF' : 'Stop';
            button.setAttribute('aria-label',
                (playing ? 'Play' : 'Stop') + ' animated preview: ' + img.alt);
        });

        img.addEventListener('error', function () {
            if (img.getAttribute('src') === animated) {
                img.setAttribute('src', still);
                button.remove();
            }
        });

        img.parentElement.appendChild(button);
    });

    // Keep showcase audio focused on one character at a time.
    var showcaseVideos = Array.prototype.slice.call(
        document.querySelectorAll('.showcase-video')
    );
    showcaseVideos.forEach(function (video) {
        video.addEventListener('play', function () {
            showcaseVideos.forEach(function (other) {
                if (other !== video) other.pause();
            });
        });
    });

    document.querySelectorAll('.showcase-play').forEach(function (button) {
        var video = button.parentElement.querySelector('.showcase-video');
        button.addEventListener('click', function () {
            button.hidden = true;
            var playback = video.play();
            if (playback) {
                playback.catch(function () {
                    button.hidden = false;
                });
            }
        });
        video.addEventListener('ended', function () {
            button.hidden = false;
            button.setAttribute('aria-label', button.getAttribute('aria-label').replace(/^Play/, 'Replay'));
        });
    });

    // Printing should include abstracts and other collapsed details.
    var closedDetails = [];
    window.addEventListener('beforeprint', function () {
        closedDetails = Array.prototype.slice.call(
            document.querySelectorAll('details:not([open])')
        );
        closedDetails.forEach(function (details) {
            details.open = true;
        });
    });
    window.addEventListener('afterprint', function () {
        closedDetails.forEach(function (details) {
            details.open = false;
        });
        closedDetails = [];
    });
}());
