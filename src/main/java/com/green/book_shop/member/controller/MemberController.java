package com.green.book_shop.member.controller;

import com.green.book_shop.member.dto.MemberDTO;
import com.green.book_shop.member.service.MemberService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

@RequiredArgsConstructor
@Controller
public class MemberController {
  private final MemberService memberService;

  @ResponseBody
  @GetMapping("/member/id-dup")
  public boolean idDup(@RequestParam(name = "id")String id){
    return memberService.isIdDup(id);
  }

  @PostMapping("member/join")
  public String join(MemberDTO memberDTO){
    memberDTO.setMemTel();
    memberService.insertMem(memberDTO);
    return "redirect:/";
  }
}
