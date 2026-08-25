package com.green.book_shop.member.service;

import com.green.book_shop.member.dto.MemberDTO;
import com.green.book_shop.member.mapper.MemberMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@RequiredArgsConstructor
@Service
public class MemberService {
  private final MemberMapper memberMapper;

  public boolean isIdDup(String id){
    return memberMapper.isIdDup(id) != null;
  }

  public void insertMem(MemberDTO memberDTO){
    memberMapper.insertMem(memberDTO);
  }
}
