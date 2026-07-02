package com.test.pbackend1.service.impl;

import com.test.pbackend1.dto.UserDto;
import com.test.pbackend1.model.User;
import com.test.pbackend1.repository.UserRepository;
import com.test.pbackend1.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.client.ResourceAccessException;

import java.util.Collections;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    private UserDto mapToDto(User user){
        return new UserDto(user.getId() , user.getUsername() , user.getEmail());
    }

    @Override
    public UserDto createUser(User user) {
        if(userRepository.findByEmail(user.getEmail()).isPresent()){
            throw new RuntimeException("User Not found");
        }
        User savedUser = userRepository.save(user);
        return mapToDto(savedUser);
    }

    @Override
    public List<UserDto> getUsers() {
        return  userRepository.findAll()
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public UserDto updateUser(Long id, User userDetails) {
        User user = userRepository.findById(id) .orElseThrow(() -> new ResourceAccessException("User not found"));
        user.setUsername(userDetails.getUsername());
        user.setEmail(userDetails.getEmail());
        user.setPassword(userDetails.getPassword());

        User updatedUser = userRepository.save(user);
        return mapToDto(updatedUser);
    }

    @Override
    public UserDto getUserBtId(Long id) {
        User user = userRepository.findById(id).orElseThrow(() -> new ResourceAccessException("User not found  "+id+"" ));
        return mapToDto(user);
    }

    @Override
    public String deleteUser(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found " ));
        userRepository.delete(user);
        return "User deleted successfully";
    }
}
