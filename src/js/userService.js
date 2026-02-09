async function fetchRandomUser() {
    try {
        const response = await fetch('https://randomuser.me/api/');
        const data = await response.json();
        const user =  data.results[0];

        return {
            name: `${user.name.first} ${user.name.last}`,
            email: user.email,
            city: user.location.city,
            country: user.location.country,
            phone: user.phone,
            avatar: user.picture.large
        };
    } catch (error) {
        console.error('Error fetching user:', error);
        throw error;
    }
}