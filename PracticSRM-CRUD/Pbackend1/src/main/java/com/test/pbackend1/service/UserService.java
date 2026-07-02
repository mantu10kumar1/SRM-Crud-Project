package com.test.pbackend1.service;

import com.test.pbackend1.dto.UserDto;
import com.test.pbackend1.model.User;

import java.util.List;

public interface UserService {
     UserDto createUser(User user);
     List<UserDto> getUsers();
     UserDto updateUser(Long id , User user);
     UserDto getUserBtId(Long id);
     String deleteUser(Long id);
}
