import React from 'react';
import FilterChips from '#app/PhysiciansAll/FilterChips';
import PhysiciansAllLayout from '#app/PhysiciansAll/Layout';
import OnlineStatus from '#app/PhysiciansAll/OnlineStatus';
import PhysiciansList from '#app/PhysiciansAll/PhysiciansList';
import SearchSection from '#app/PhysiciansAll/SearchSection';
import SortOptions from '#app/PhysiciansAll/SortOptions';
import { PhysiciansAllProvider } from '#app/PhysiciansAll/Context';

function AllPhysiciansScreen() {
  return (
    <PhysiciansAllProvider>
      <PhysiciansAllLayout
        sidebar={
          <>
            <SearchSection />
            <OnlineStatus />
            <FilterChips />
            <SortOptions />
          </>
        }
      >
        <PhysiciansList />
      </PhysiciansAllLayout>
    </PhysiciansAllProvider>
  );
}

export default AllPhysiciansScreen;
