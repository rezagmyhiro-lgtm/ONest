#include <algorithm>
#include <string>
#include <vector>
struct Candidate { std::string id; double genre_match; double rating; double freshness; };
// Small, explainable ranking example; production systems need real catalogue data.
double score(const Candidate& f) {
  return 0.55 * f.genre_match + 0.30 * f.rating + 0.15 * f.freshness;
}
std::vector<Candidate> rank_films(std::vector<Candidate> films) {
  std::stable_sort(films.begin(), films.end(), [](const Candidate& a, const Candidate& b) {
    return score(a) > score(b);
  });
  return films;
}