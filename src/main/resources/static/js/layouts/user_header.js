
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
const idIsVal = id_tag =>{
  const id = id_tag.previousElementSibling.value;
  if(id === ''){
    set_id_p('invalid', 'id를 입력하지 않았습니다.');

    return;
  }
  else if(id.length < 4 || id.length > 20){
    set_id_p('invalid', 'id 글자수가 4 ~ 20에 해당하지 않습니다.');

    return;
  }

  axios.get('/member/id-dup', {params : {id : id}})
  .then(response => {
    if(response.data){
      set_id_p('invalid', '헤당 id는 중복입니다.')
    }
    else{
      set_id_p('valid', '사용 가능한 id입니다');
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

const goJoin =  tag => {
  const memTel = document.querySelector('#tel1').value + '-' + 
  document.querySelector('#tel2').value + '-' +
  document.querySelector('#tel3').value ;
  document.querySelector('input[name="memTel"]').value = memTel;

  tag.closest('form').submit();
} 


