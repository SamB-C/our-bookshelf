import { getBooks, getCombinedRatings, getLocation } from '@/app/(accounts)/account-page/requests'
import { getUserSalt } from '@/app/(accounts)/login/requests'
import { getExchanges } from '@/app/(exchanges)/current-exchanges/requests'
import { getExchange } from '@/app/(exchanges)/requests'
import { getGroups } from '@/app/my-library/requests'
import { getRecommendations } from '@/app/recommendations/requests'
import { getSearchResults } from '@/app/search/requests'
import { resetDatabase } from '@/src/lib/setupTestData'
import { promises as fs } from 'fs'
import { describe } from 'node:test'

beforeAll(() => {
    return resetDatabase();
})

describe("getUserSalt request", () => {
    it("Returns the correct salt for Alice", async () => {
        const USERS_DATA = await fs.readFile('./testDataJSON/Users.json', 'utf-8');
        const ALICE = JSON.parse(USERS_DATA)[0];
        return getUserSalt(ALICE.Username)
            .then((res) => {
                expect(res).toBe(ALICE.Salt)
            });
    });

    it("Rejects an invalid username", () => {
        return getUserSalt("Fred")
            .then((res) => {
                expect(res).toBe("Username doesn't exist")
            });
    });
});


const EXPECTED_VALUE_DOUG = [
    {
        role: "Lending",
        ratings: {
            overallRating: 3,
            pastRatings: [
                {
                    starRating: 3,
                    specificRequirements: [
                        {
                            requirement: "Requirement 1",
                            met: false
                        },
                        {
                            requirement: "Requirement 2",
                            met: false
                        },
                        {
                            requirement: "Requirement 3",
                            met: false
                        },
                    ],
                    comment: "Lender was helpful."
                }
            ]
        }
    },
    {
        role: "Borrowing",
        ratings: {
            overallRating: 4.5,
            pastRatings: [
                {
                    starRating: 5,
                    specificRequirements: [
                        {
                            requirement: "Requirement 1",
                            met: true
                        },
                        {
                            requirement: "Requirement 2",
                            met: true
                        },
                        {
                            requirement: "Requirement 3",
                            met: true
                        },
                    ],
                    comment: "Went smoothly"
                },
                {
                    starRating: 4,
                    specificRequirements: [
                        {
                            requirement: "Requirement 1",
                            met: true
                        },
                        {
                            requirement: "Requirement 2",
                            met: false
                        },
                        {
                            requirement: "Requirement 3",
                            met: false
                        },
                    ],
                    comment: "Handed book back late."
                }
            ]
        }
    }
]

describe("getRatingsAboutUser request", () => {
    it("Returns empty list for Bob", async () => {
        return getCombinedRatings("Bob")
            .then(res => {
                expect(res).toStrictEqual([])
            })
    });

    it("Rejects an invalid username", () => {
        return getCombinedRatings("Fred")
            .then((res) => {
                expect(res).toBe("Username doesn't exist")
            });
    });

    it("Gets correct ratings for Doug", () => {
        return getCombinedRatings("Doug")
            .then((res) => {
                expect(res).toStrictEqual(EXPECTED_VALUE_DOUG)
            });
    })
});


describe("getLocation request", () => {
    it("Rejects an invalid username", () => {
        return getLocation("Fred")
            .then((res) => {
                expect(res).toBe("Username doesn't exist")
            });
    });

    it("Gets location of Alice", async () => {
        const USERS_DATA = await fs.readFile('./testDataJSON/Users.json', 'utf-8');
        const ALICE = JSON.parse(USERS_DATA)[0];
        return getLocation(ALICE.Username)
            .then(res => {
                expect(res).toBe(ALICE.Location);
            });
    });
})

const DOUGS_BOOKS = [
    {
        bookID: 12,
        title: "A Christmas Carol",
        author: "Charles Dickens",
        tags: [
            "Tag 1",
            "Old",
            "Paperback"
        ],
        location: "Finland"
    }
]

describe("getBooks request", () => {
    it("Gets Doug's book", () => {
        return getBooks("Doug")
            .then(res => {
                expect(res).toStrictEqual(DOUGS_BOOKS);
            }) 
    })
})


const BOOK1 = {
    bookID: 1,
    title: "A Christmas Carol",
    author: "Charles Dickens",
    tags: ["Tag 1", "Old"],
    location: "Antartica"
};
const BOOK2 = {
    bookID: 2,
    title: "Oliver Twist",
    author: "Charles Dickens",
    tags: [],
    location: "Antartica"
}
const BOOK3 = {
    bookID: 3,
    title: "David Copperfield",
    author: "Charles Dickens",
    tags: [],
    location: "Antartica"
}
const BOOK6 = {
    bookID: 6,
    title: "The Fellowship of the Ring",
    author: "J.R.R. Tolkien",
    tags: [],
    location: "Antartica"
}
const BOOK7 = {
    bookID: 7,
    title: "The Two Towers",
    author: "J.R.R. Tolkien",
    tags: [],
    location: "Antartica"
}
const BOOK9 = {
    bookID: 9,
    title: "Casino Royale",
    author: "Ian Fleming",
    tags: [],
    location: "Antartica"
}


const BOBS_GROUPS = {
    groups: [
        {
            groupId: 2,
            name: "My Books",
            books: [1, 2, 3, 6, 7, 9]
        },
        {
            groupId: 3,
            name: "Group 1",
            books: [1, 6, 7]
        }
    ],
    books: [BOOK1,BOOK2,BOOK3,BOOK6,BOOK7,BOOK9]
}

describe("getGroups requset", () => {
    it("Rejects an invalid username", () => {
        return getGroups("Fred")
            .then((res) => {
                expect(res).toBe("Username doesn't exist")
            });
    });

    it("Gets Bob's groups correctly", () => {
        return getGroups("Bob")
            .then(res => {
                expect(res).toStrictEqual(BOBS_GROUPS)
            })
    })
})

const BOOK4 = {
    ...BOOK3,
    bookID: 4,
    title: "A Tale of Two Cities",
    location: "Antartica"
};
const BOOK5 = {
    ...BOOK6,
    bookID: 5,
    title: "The Hobbit",
    location: "Artic"
};
const BOOK8 = {
    ...BOOK5,
    bookID: 8,
    title: "The Return of the King"
};
const BOOK10 = {
    ...BOOK9,
    bookID: 10,
    title: "Live and Let Die",
    location: "Artic"
};
const BOOK11 = {
    ...BOOK10,
    bookID: 11,
    title: "Moonraker"
};
const BOBS_RECOMMENDATIONS = [
    {
        group: "My Books",
        books: [BOOK4,BOOK5,BOOK8,BOOK10,BOOK11]
    },
    {
        group: "Group 1",
        books: [BOOK5,BOOK8,BOOK2,BOOK3,BOOK4,]
    }
];

describe("getRecommendations request", () => {
    it("Rejects an invalid username", () => {
        return getRecommendations("Fred")
            .then((res) => {
                expect(res).toBe("Username doesn't exist")
            });
    });

    it("Gets Bob's recommendations correctly", () => {
        return getRecommendations("Bob")
            .then(res => {
                expect(res).toStrictEqual(BOBS_RECOMMENDATIONS)
            })
    })
})


const BOOK12 = {
    ...BOOK1,
    tags: [...BOOK1.tags, "Paperback"],
    location: "Finland",
    bookID: 12
}

describe("getSearchResults request", () => {
    it("Rejects an invalid username", () => {
        return getSearchResults("Fred", "", [""])
            .then((res) => {
                expect(res).toBe("Username doesn't exist")
            });
    });

    it("Gets search results no filtering", () => {
        return getSearchResults("Charlie", BOOK4.title, BOOK4.tags)
            .then(res => {
                expect(res).toStrictEqual([BOOK4]);
            })
    });

    it("Gets multiple search results ordered by location", () => {
        return getSearchResults("Doug", BOOK1.title, BOOK1.tags)
            .then(res => {
                expect(res).toStrictEqual([
                    BOOK12, BOOK1
                ]);
            })
    });

    it("Filters by tags correctly", () => {
        return getSearchResults("Doug", BOOK12.title, BOOK12.tags)
            .then(res => {
                expect(res).toStrictEqual([BOOK12]);
            })
    });

    it("Searches correctly for non-existent title", () => {
        return getSearchResults("Doug", "Dune", [])
            .then(res => {
                expect(res).toStrictEqual([]);
            })
    })
})


const BOBS_EXCHANGES = {
    'pending': [],
    'current': [],
    'complete': []
}

describe("getExchanges request", () => {
    it("Rejects an invalid first username", () => {
        return getExchanges("Fred", null)
            .then((res) => {
                expect(res).toBe("Username doesn't exist")
            });
    });

    it("Rejects an invalid second username", () => {
        return getExchanges("Alice", "Fred")
            .then((res) => {
                expect(res).toBe("Username doesn't exist")
            });
    });

    it("Rejects exchanges with ratings", () => {
        return getExchanges("Bob", null)
            .then(res => {
                expect(res).toStrictEqual(BOBS_EXCHANGES);
            });
    });

    it("Gets valid exchanges with one user", () => {
        return getExchanges("Alice", null)
            .then(res => {
                expect(res.pending).toHaveLength(2);
                expect(res.current).toHaveLength(1);
                expect(res.complete).toHaveLength(1);
            });
    });
    
    it("Gets valid exchanges with two users", () => {
        return getExchanges("Alice", "Doug")
            .then(res => {
                expect(res.pending).toHaveLength(1);
                expect(res.current).toHaveLength(1);
                expect(res.complete).toHaveLength(1);
            });
    });
})


const ALICE_CHARLIE_EXCHANGE = {
    state: 'pending',
    exchangeId: 7,
    book: BOOK2,
    users: {
        lending: "Alice",
        borrowing: "Charlie"
    },
    confirmed: {
        lender: true,
        borrower: false
    },
    requirements: [],
    startDate: "2030-01-01T00:00:00.000Z",
    endDate: "2030-01-02T00:00:00.000Z"
}

describe("getExchange request", () => {
    it("Rejects an invalid first username", () => {
        return getExchange("Fred", "Alice", 1)
            .then((res) => {
                expect(res).toBe("Username doesn't exist")
            });
    });

    it("Rejects an invalid second username", () => {
        return getExchange("Alice", "Fred", 1)
            .then((res) => {
                expect(res).toBe("Username doesn't exist")
            });
    });

    it("Rejects an invalid exchange ID", () => {
        return getExchange("Alice", "Bob", 8)
            .then((res) => {
                expect(res).toBe("Exchange doesn't exist")
            });
    });

    it("Gets valid exchange correctly", () => {
        return getExchange("Alice", "Charlie", 7)
            .then(res => {
                expect(res).toStrictEqual(ALICE_CHARLIE_EXCHANGE);
            });
    });
})