import React, { useEffect, useState } from 'react';
import { useGetProfileQuery } from '../../../services/api/user/userApi';
import MovieCard from '../../../components/movieCard';

type Movie = {
  id: number;
  title: string;
  posterUrl: string;
  watched: boolean;
  isFavorite: boolean;
};

const Profile = () => {
  const { data: user, isLoading, isSuccess } = useGetProfileQuery({});
  console.log({ user })

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (isSuccess) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: '20px', color: "#fff" }}>
        <h2>İzlediklerim</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
          {user.watched?.map((movie: any) => <MovieCard movie={movie} />)}
        </div>
        <h2>Favorilerim</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
          {user.favorites?.map((movie: any) => <MovieCard movie={movie} />)}
        </div>
      </div>
    );
  }
};

export default Profile;
