 window.onload = function () {

	var $window = $(window);
	debugMode(true);

	
	$.fn.panelOpenCloseCTRL = function(){
		$('.panel').find('.run').each(function(i,e) {
			$(this).attr('index',i);
			$(this).siblings('.del').attr('index',i);
		});


		$('.panel__header').parents('.panel').siblings().find('.panel__content').slideUp();
		$('body').on('click','.panel__header', function(){
			$(this).parents('.panel').find('.panel__content').slideToggle();
			$(this).parents('.panel').siblings().find('.panel__content').slideUp();
			console.log('row header clicked');
		});
	}


	$('body').on('click','.getall', function(){
		fetchAllScripts();
	});

	$('body').on('click','.run,.del',function(e){
		let _this = $(this);

		if(_this.hasClass('run')){
			runScript($(this));
			e.stopImmediatePropagation();
		}else if(_this.hasClass('del')){
			saveFetchDelScript('del',Number(_this.attr('index')));
		}
		
	});

	async function scriptAutoRun(){
		await fetchAllScripts();
		let _this = $('.run').eq(0);
		runScript(_this);
	}

	async function fetchAllScripts(){
		let totalNodes = await DB_CTRL('allKeys');
		if(totalNodes == null){
			return;
		}
		let totalIndex = Object.keys(totalNodes).length;
		for(let i=0; i < totalIndex;i++){
			let indexNode = $('.panel').find(`[index=${totalNodes[i]}]`);
			let scriptVal = await saveFetchDelScript("fetchItem",totalNodes[i]);
			indexNode.parents('.panel').find('textarea').val(scriptVal);
		}

	}

	async function saveFetchDelScript(command,index,scriptBody = null){
		if(command == "save"){
			await DB_CTRL('set',index,scriptBody);
		}else if(command == "fetchItem"){
			if(index != undefined){
				return await DB_CTRL('get',index);
			}
		}else if(command == "del"){
			if(index != undefined){
				await DB_CTRL('clear',index);
				$('.panel').find(`[index=${index}]`).parents('.panel').find('textarea').val('');
			}
		}
	}
	 
	function getScriptFromSource(_this) {
        //var s = `console.log(document.body); return document.body; `;

		var scriptBody = _this.parents('.panel').find('textarea').val();
		saveFetchDelScript('save',Number(_this.attr('index')),scriptBody);
		var f = `function yogesh(){ ${scriptBody} }`;
		return f;
    }

	function runScript(_this){
		 
		function tabScriptExecuter(functionName){
			//We have permission to access the activeTab, so we can call chrome.tabs.executeScript:
			chrome.tabs.executeScript({
				code: '(' + functionName + ')();' //argument here is a string but function.toString() returns function's code
			}, (results) => {
				//Here we have just the innerHTML and not DOM structure. to get data, use return in function
				console.log('Popup Recieved:',results)
			});
		}
		tabScriptExecuter(getScriptFromSource(_this));
		 
	}

	
	async function DB_CTRL(command,key = null,val = null){
		if(command == "set"){
			localStorage.setItem(key, val);
		}else if(command == "get"){
			let item = await localStorage.getItem(key);
			return item;
		}else if(command == "clear"){
			if(key != null){
				localStorage.removeItem(key);
			}else{
				localStorage.clear();
			}
		}else if(command == "allKeys"){
			if(localStorage.length < 1){
				return null;
			}
			let keys = [];
			for (let i = 0; i < localStorage.length; i++) {
				keys.push(localStorage.key(i));
			}
			return keys;
		}
	}
	

	function debugMode(command = false){
		if(command == false){
			//no console visible
			console.log  = function(){};
			console.error = function(){};
			return;
		}
		
	}

//------call all functions
$window.panelOpenCloseCTRL();
scriptAutoRun();
//================================================================

/* -----

// Append Button
	let clrFunBtn = setInterval(funBtn, 1000);
	function funBtn(){
	var tab = document.getElementsByClassName('getUrlModel').length;

		var btnAppend = 0;
		if(btnAppend){
			console.log(tab);
		} else{
			var btn = document.createElement("button");
			btn.value = "Click Here";
			btn.id = "getUrlModel";
			btn.type = "button";
			//btn.src = imgURL;
			btn.style.cssText = "display: block; max-width:217; font-size:15px; font-weight:bold; left:calc(69% - 65px); margin-top:9px; padding:5px 10px; position: absolute; z-index:99999; font-size: 16px; border-radius: 3px; box-shadow:0px 0px 2px #999; background: #ffdf06; color: #000000 ; border: 2px solid #ffdf06;"
			document.querySelector("body").prepend(btn);//append
			document.getElementById("getUrlModel").classList.add("getUrlModel");
			document.getElementById("getUrlModel").innerHTML = "Import from The Common";
			clearInterval(clrFunBtn);
		}}

//Append iframe
		// $('body').prepend( $( "<div class='modelWrapBg' style='background: rgba(6, 6, 6, 0.5); height:100px; width:100px; min-width:100%; min-height:100%; position:absolute; z-index:999; display:none;'></div>"+"<div class='modelWrap' style='display:none; box-shadow:0 0 7px #ccc; position:absolute; margin:auto; top:0; bottom:0; z-index:9999; left:0; right:0; border:1px solid #ccc; background-color:#ccc; width:70%; height:80%; min-width:20%; min-height:20%; resize:both; overflow:hidden;'><div style='background:#ffdf06; box-shadow:0 0 3px #ccc; height:17px; width:17px; position:absolute; bottom:0; right:0; overflow:hidden'><span style='display:block; height: 1px; background: #666; margin-top:60%; transform: rotate(138deg); width: 116%;'></span><span style='display:block; height: 1px; background: #666; margin-top: 32%; transform: rotate(138deg); width: 116%;'></span></div><a href='javascript:void(0)' style=' background: #ffdf06; text-decoration :none; display: flex; position: absolute; right: -0px; top: -0px; padding: 4px; height: 20px; width: 17px; font-size: 14px; line-height:14px; font-weight:bold; justify-content: center; align-items: center; color: #000;  font-family:arial !important; padding:0 !important; box-shadow: 0 0 3px #ccc; z-index: 999999;' id='closeIframe'>X</a><iframe src='https://thecommon.stylelabs.cloud/en-us/eBusiness_HomePage/ebusinessimages' width='100%' height='100%'style='width:100%; height:calc(100% - 0px); border:0; outline:none; padding:0;' id='mcCainIframe'></iframe></div>") );
		// 	 myFrame = $("#mcCainIframe").contents().find('body').css('color', 'red');
		// }
	 
// open iframe by click above created button on website
		// $(document).on('click', '#getUrlModel', function(){ 
		// 	 $('.modelWrap, .modelWrapBg').show();
		// 	 $('body').css('overflow', 'hidden');	
		// 	 copyPasteActionCTRL('copyStart');
		// });

// close iframe
		// $(document).on('click', '#closeIframe',  function(){ 
		// 	 $('.modelWrap, .modelWrapBg').hide();
		// 	 $('body').removeClass('modelOverlay');
		// 	 $('body').css('overflow', 'auto');
			 
		// 	 copyPasteActionCTRL('paste');
		// });

		//copy function

		
		var copiedUrl = null;
		var copyExternalSourceCB = null;

		function pasteLocationFinderInIframe(){
			let iframeID = "builder";
			//let pasteLocationID = "#cke_291_textInput";

			let iframeDoc = document.getElementById(iframeID).contentWindow.document;
			let pasteLocation = iframeDoc.querySelectorAll('.cke_dialog_contents table table table')[0].querySelectorAll('tr')[1].querySelectorAll('input')[0];
			if(pasteLocation == undefined || pasteLocation == null){
				console.log("paste location not found =========================>");
			}
			console.log(pasteLocation);
			return pasteLocation;
		}

		function copyPasteActionCTRL(command){

			if(command == "paste"){
				let pasteLocation = pasteLocationFinderInIframe();
				let copyText = copiedUrl;
	
				if(copyText != null && copyText != undefined){
					if(copyText.length > 0){

						if(copyText.indexOf('https://mss')!=-1){
							console.log('paste value',copyText);
							pasteLocation.value = copyText;
						}else{
							console.log('paste value not from iframe');
						}
						
					}else{
						console.log('paste value empty');
					}
				}else{
					console.log('paste value null or undefined');
				}
				copyPasteActionCTRL('copyStop');
			}else if(command == "copyStart"){
				navigator.clipboard.writeText("");
				copyExternalSourceCB = setInterval(copyExternalSourceCBFun, 450);

				async function copyExternalSourceCBFun() {
					copiedUrl = await navigator.clipboard.readText();
					console.log('copiedUrl',copiedUrl);
				}
			}else if(command == "copyStop"){
				if(copiedUrl != null){
					console.log('clearling copyExternalSourceCB');
					clearInterval(copyExternalSourceCB);
					copiedUrl = null;
				}
			}
			
		}

		function setMeta(url){   
			var img = new Image();
			img.addEventListener("load", function(){
				let el = document.getElementById("builder").contentWindow.document.querySelectorAll('.cke_dialog_contents table table table')[0].querySelectorAll('tr')[3].querySelectorAll('input');
				el[0].value = this.naturalWidth;
				el[1].value = this.naturalHeight;
			});
			img.src = url;
		}


		----- */



}






