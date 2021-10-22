
function testfunc() {
	let time = Math.round(Amplitude.getSongDuration() - Amplitude.getSongPlayedSeconds());
	let minutes = Math.floor(time / 60);
	let seconds = time - minutes * 60;
	return 'Écouter ma présentation: -' + minutes + ':' + String(seconds).padStart(2, '0') + ' min';
}

Amplitude.init({
	"songs": [
		{
			"url": "./audio/audio.mp3",
		}
	],
	callbacks: {
		timeupdate: function () {
			document.getElementById('time').innerHTML = testfunc();
			const div = document.querySelector('#fill');
			div.style.width = Amplitude.getSongPlayedPercentage() + '%';
		},
		ended: function () {
			document.querySelector('#fill').style.width = '0%';
		},
		loadeddata: function () {
			document.getElementById('time').innerHTML = testfunc();
		}
	},
	debug: false
});