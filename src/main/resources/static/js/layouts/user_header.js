
//아이디 중복검사 결과 p태그 디자인 변경하는 함수
const set_id_p = (result, msg) => {
  //유효한 결과
  const id_p = document.querySelector('#id-p'); 
  id_p.textContent = msg;

  if(result === 'valid'){
    id_p.classList.remove('invalid');
    id_p.classList.add('valid');
  }
  else{ // 'invalid'
    id_p.classList.remove('valid');
    id_p.classList.add('invalid');
  }
}

//회원가입 모달에서 중복검사 버튼 클릭 시 실행되는 함수
const idIsDup = id_tag =>{
 const memId = document.querySelector('#join-modal input[name="memId"]').value;

  //아이디 정규식
  const id_regex = /^[A-Za-z0-9]{4,20}$/;
  if(!id_regex.test(memId)){
    set_id_p('invalid', 'id는 4~20글자 영문, 숫자만 가능합니다.');
    return;
  }

  axios.get('/member/id-dup', {params : {id : memId}})
  .then(response => {
    if(response.data){
      set_id_p('invalid', '헤당 id는 중복입니다.')
    }
    else{
      set_id_p('valid', '사용 가능한 id입니다');
      
      //회원가입 버튼 활성화(disabled 속성 제거)
      const join_btn = document.querySelector('#join-btn');
      join_btn.removeAttribute('disabled');
    }
  })
  .catch(error =>{
    console.log('중복 체크 중 에러 발생');
    console.log(error);
  });
}

const postCode = () => {
  new kakao.Postcode({
        oncomplete: function(data) {
           var roadAddr = data.roadAddress; // 도로명 주소 변수
           document.querySelector('#mem-addr').value = roadAddr;
        }
    }).open();
}



//회원가입 모달창에서 id변경 시 실행되는 함수
const addDisabled = () =>{
  //회원가입 버튼에 disabled 속성 부여
  document.querySelector('#join-btn').setAttribute('disabled', '');

  //id 유효성 검사 p태그도 초기화
  document.querySelector('#id-p').textContent = '';
}

//회원가입 유효성 검사 함수
//유효성 검사 성공 시 리턴으로 true
const joinValigate = () =>{
  //유효성 검사 결과를 저장하는 변수
  let result = true;

  //비밀번호 정규식
  const pw_regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z0-9]{6,20}$/;
  //이름 정규식
  const name_regex =  /^[가-힣]{2,10}$/;
  //연락처 정규식
  const tel_regex = /^01([0|1|6|7|8|9])-?([0-9]{3,4})-?([0-9]{4})$/;

  //input태그에 입력한 값
  const memPw = document.querySelector('#join-modal input[name="memPw"]').value;
  const confirmPw = document.querySelector('#confirmPw').value;
  const memName = document.querySelector('input[name="memName"]').value;
  const memTel1 = document.querySelector('input[name="memTel1"]').value;
  const memTel2 = document.querySelector('input[name="memTel2"]').value;
  const memTel3 = document.querySelector('input[name="memTel3"]').value;

  //완성된 연락처 
  const memTel = `${memTel1}-${memTel2}-${memTel3}`;

  //아이디 유효성 검사 실패 시
  if(!id_regex.test(memId)){

    result = false;
  }

  //비밀번호 유효성 검사 실패 시
  if(!pw_regex.test(memPw)){
    result = false;
    document.querySelector('#pw-p').textContent = '6~20글자, 영문과 숫자 조합만 가능합니다.';
  }
  
  //입력한 두 비밀번호가 일하지 않으면
  if(memPw !== confirmPw){
    result = false;
    document.querySelector('#pw-p').textContent = '입력한 비밀번호가 일치하지 않습니다.';
  }
  
  //이름 유효성 검사 실패 시
  if(!name_regex.test(memName)){
    result = false;
    document.querySelector('#name-p').textContent = '2~10글자, 한글만 가능합니다.';
  }
  
  //연락처 유효성 검사 실패 시
  if(!tel_regex.test(memTel)){
    result = false;
    document.querySelector('#tel-p').textContent = '연락처 정보가 정확하지 않습니다.';
  }

  return result;
}

//회원가입 버튼 클릭 시 실행함수
//유효성 검사 및 회원가입 요청
const goJoin =  () => {
  const memTel = document.querySelector('#tel1').value + '-' + 
  document.querySelector('#tel2').value + '-' +
  document.querySelector('#tel3').value ;
  document.querySelector('input[name="memTel"]').value = memTel;


  const valigate_result = joinValigate();
  //유효성 검사 성공 시
  if(valigate_result){
    document.querySelector('#join-form').submit();
  }
} 