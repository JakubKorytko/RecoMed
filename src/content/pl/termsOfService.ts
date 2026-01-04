import { squash } from "@src/content/helpers";

const { _ } = squash;

const termsOfService = {
  toUseRecoMed: squash(
    "Aby korzystać z RecoMed, musisz:",
    _,
    "• Być licencjonowanym pracownikiem służby zdrowia.",
    "• Podać dokładne informacje dotyczące swoich kwalifikacji.",
    "• Przejść proces weryfikacji.",
    "• Mieć co najmniej 21 lat.",
    "• Posiadać uprawnienia do wykonywania zawodu lekarza.",
    _,
    "Zastrzegamy sobie prawo do weryfikacji Twoich kwalifikacji i możemy zawiesić konta, które podają fałszywe informacje.",
  ),
} as const;

export default termsOfService;
