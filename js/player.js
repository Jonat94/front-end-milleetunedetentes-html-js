
		Amplitude.init({
			"songs": [
				{
					"url": "./audio/audio.mp3",
				}
			],
			callbacks: {
				timeupdate: function () {
					//let time = 0;
					//  console.log(Amplitude.getSongPlayedPercentage());



					let time = Math.round(Amplitude.getSongDuration() - Amplitude.getSongPlayedSeconds());
					let minutes = Math.floor(time / 60);
					let seconds = time - minutes * 60;

					if (time !== time) {
						document.getElementById('time').innerHTML = 'Écouter ma présentation: -1:02 min';
					}
					else {
						//  document.getElementById('progress').innerHTML = Math.round( Amplitude.getSongPlayedPercentage() ) + '%';
						document.getElementById('time').innerHTML = 'Écouter ma présentation: -' + minutes + ':' + String(seconds).padStart(2, '0') + ' min';
						const div = document.querySelector('#fill');
						div.style.width = Amplitude.getSongPlayedPercentage() + '%';
						//  document.getElementsById('progressbar').className.setAttribute('width', Math.round( Amplitude.getSongPlayedPercentage() ) + '%');


					}
				}
				,
				ended: function () {
					document.querySelector('#fill').style.width = '0%';
				},
				debug: false
			}
		});