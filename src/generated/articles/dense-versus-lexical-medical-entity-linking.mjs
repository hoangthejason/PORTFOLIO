// Generated from src/content/blog/dense-versus-lexical-medical-entity-linking.mdx; do not edit.
import {Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
function _createMdxContent(props) {
  const _components = {
    annotation: "annotation",
    code: "code",
    em: "em",
    figcaption: "figcaption",
    figure: "figure",
    h2: "h2",
    li: "li",
    math: "math",
    mfrac: "mfrac",
    mi: "mi",
    mn: "mn",
    mo: "mo",
    mrow: "mrow",
    mspace: "mspace",
    msub: "msub",
    msubsup: "msubsup",
    msup: "msup",
    mtext: "mtext",
    munder: "munder",
    munderover: "munderover",
    ol: "ol",
    p: "p",
    pre: "pre",
    semantics: "semantics",
    span: "span",
    strong: "strong",
    table: "table",
    tbody: "tbody",
    td: "td",
    th: "th",
    thead: "thead",
    tr: "tr",
    ul: "ul",
    ...props.components
  }, {Algorithm, Callout, Figure, Metric, References} = _components;
  if (!Algorithm) _missingMdxReference("Algorithm", true);
  if (!Callout) _missingMdxReference("Callout", true);
  if (!Figure) _missingMdxReference("Figure", true);
  if (!Metric) _missingMdxReference("Metric", true);
  if (!References) _missingMdxReference("References", true);
  return _jsxs(_Fragment, {
    children: [_jsx(_components.p, {
      children: "Medical entity linking maps a mention in context to an identifier in a terminology\nsuch as RxNorm or ICD. The first hard problem is candidate generation: among\nthousands or millions of concept names and synonyms, retrieve a small set that\nstill contains the correct concept."
    }), "\n", _jsx(_components.p, {
      children: "Lexical and dense retrievers fail differently. Lexical search is excellent when a\nnoisy mention shares a rare token with the terminology. Dense retrieval can bridge\nparaphrases and abbreviations, but may return semantically plausible concepts that\nmiss a decisive qualifier such as route, dosage form, laterality, or negation. A\nreliable linker treats their disagreement as information."
    }), "\n", _jsx(_components.h2, {
      id: "formalizing-candidate-retrieval",
      children: "Formalizing candidate retrieval"
    }), "\n", _jsxs(_components.p, {
      children: ["Let ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "m"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "m"
              })]
            })
          })
        }), _jsx(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.4306em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "m"
            })]
          })
        })]
      }), " be a mention, ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "c"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "c"
              })]
            })
          })
        }), _jsx(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.4306em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "c"
            })]
          })
        })]
      }), " its surrounding context, and ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  mathvariant: "script",
                  children: "E"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\mathcal{E}"
              })]
            })
          })
        }), _jsx(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.6833em"
              }
            }), _jsx(_components.span, {
              className: "mord mathcal",
              style: {
                marginRight: "0.0894em"
              },
              children: "E"
            })]
          })
        })]
      }), " the catalogue\nof concept entries. Candidate generation returns"]
    }), "\n", _jsx(_components.span, {
      className: "katex-display",
      children: _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            display: "block",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    mathvariant: "script",
                    children: "C"
                  }), _jsx(_components.mi, {
                    children: "k"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "m"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  children: "c"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.msub, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      mathvariant: "normal",
                      children: "topK"
                    }), _jsx(_components.mo, {
                      children: "⁡"
                    })]
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "e"
                    }), _jsx(_components.mo, {
                      children: "∈"
                    }), _jsx(_components.mi, {
                      mathvariant: "script",
                      children: "E"
                    })]
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "score"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "m"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  children: "c"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  children: "e"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\mathcal{C}_k(m,c)\n=\n\\operatorname{topK}_{e\\in\\mathcal{E}}\n\\operatorname{score}(m,c,e)."
              })]
            })
          })
        }), _jsxs(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: [_jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathcal",
                style: {
                  marginRight: "0.0583em"
                },
                children: "C"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.3361em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.55em",
                          marginLeft: "-0.0583em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            style: {
                              marginRight: "0.0315em"
                            },
                            children: "k"
                          })
                        })]
                      })
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.15em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "m"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "c"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            }), _jsx(_components.span, {
              className: "mrel",
              children: "="
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            })]
          }), _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "1.0215em",
                verticalAlign: "-0.2715em"
              }
            }), _jsxs(_components.span, {
              className: "mop",
              children: [_jsx(_components.span, {
                className: "mop",
                children: _jsx(_components.span, {
                  className: "mord mathrm",
                  children: "topK"
                })
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.2342em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.4559em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsxs(_components.span, {
                            className: "mord mtight",
                            children: [_jsx(_components.span, {
                              className: "mord mathnormal mtight",
                              children: "e"
                            }), _jsx(_components.span, {
                              className: "mrel mtight",
                              children: "∈"
                            }), _jsx(_components.span, {
                              className: "mord mathcal mtight",
                              style: {
                                marginRight: "0.0894em"
                              },
                              children: "E"
                            })]
                          })
                        })]
                      })
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.2715em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mop",
              children: _jsx(_components.span, {
                className: "mord mathrm",
                children: "score"
              })
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "m"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "c"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "e"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsxs(_components.p, {
      children: ["The immediate objective is ", _jsxs(_components.strong, {
        children: ["recall at ", _jsxs(_components.span, {
          className: "katex",
          children: [_jsx(_components.span, {
            className: "katex-mathml",
            children: _jsx(_components.math, {
              xmlns: "http://www.w3.org/1998/Math/MathML",
              children: _jsxs(_components.semantics, {
                children: [_jsx(_components.mrow, {
                  children: _jsx(_components.mi, {
                    children: "k"
                  })
                }), _jsx(_components.annotation, {
                  encoding: "application/x-tex",
                  children: "k"
                })]
              })
            })
          }), _jsx(_components.span, {
            className: "katex-html",
            "aria-hidden": "true",
            children: _jsxs(_components.span, {
              className: "base",
              children: [_jsx(_components.span, {
                className: "strut",
                style: {
                  height: "0.6944em"
                }
              }), _jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0315em"
                },
                children: "k"
              })]
            })
          })]
        })]
      }), ":"]
    }), "\n", _jsx(_components.span, {
      className: "katex-display",
      children: _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            display: "block",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "Recall@"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsx(_components.mi, {
                  children: "k"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.mfrac, {
                  children: [_jsx(_components.mn, {
                    children: "1"
                  }), _jsx(_components.mi, {
                    children: "N"
                  })]
                }), _jsxs(_components.munderover, {
                  children: [_jsx(_components.mo, {
                    children: "∑"
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "n"
                    }), _jsx(_components.mo, {
                      children: "="
                    }), _jsx(_components.mn, {
                      children: "1"
                    })]
                  }), _jsx(_components.mi, {
                    children: "N"
                  })]
                }), _jsx(_components.mn, {
                  mathvariant: "double-struck",
                  children: "1"
                }), _jsxs(_components.mrow, {
                  children: [_jsx(_components.mo, {
                    fence: "true",
                    children: "["
                  }), _jsxs(_components.msubsup, {
                    children: [_jsx(_components.mi, {
                      children: "e"
                    }), _jsx(_components.mi, {
                      children: "n"
                    }), _jsx(_components.mo, {
                      children: "⋆"
                    })]
                  }), _jsx(_components.mo, {
                    children: "∈"
                  }), _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      mathvariant: "script",
                      children: "C"
                    }), _jsx(_components.mi, {
                      children: "k"
                    })]
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: "("
                  }), _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "m"
                    }), _jsx(_components.mi, {
                      children: "n"
                    })]
                  }), _jsx(_components.mo, {
                    separator: "true",
                    children: ","
                  }), _jsxs(_components.msub, {
                    children: [_jsx(_components.mi, {
                      children: "c"
                    }), _jsx(_components.mi, {
                      children: "n"
                    })]
                  }), _jsx(_components.mo, {
                    stretchy: "false",
                    children: ")"
                  }), _jsx(_components.mo, {
                    fence: "true",
                    children: "]"
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\operatorname{Recall@}k\n=\n\\frac{1}{N}\\sum_{n=1}^{N}\n\\mathbb{1}\\left[e_n^\\star\\in\\mathcal{C}_k(m_n,c_n)\\right]."
              })]
            })
          })
        }), _jsxs(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: [_jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.6944em"
              }
            }), _jsx(_components.span, {
              className: "mop",
              children: _jsx(_components.span, {
                className: "mord mathrm",
                children: "Recall@"
              })
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0315em"
              },
              children: "k"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            }), _jsx(_components.span, {
              className: "mrel",
              children: "="
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            })]
          }), _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "3.0954em",
                verticalAlign: "-1.2671em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mopen nulldelimiter"
              }), _jsx(_components.span, {
                className: "mfrac",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsxs(_components.span, {
                      className: "vlist",
                      style: {
                        height: "1.3214em"
                      },
                      children: [_jsxs(_components.span, {
                        style: {
                          top: "-2.314em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "mord",
                          children: _jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.109em"
                            },
                            children: "N"
                          })
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3.23em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "frac-line",
                          style: {
                            borderBottomWidth: "0.04em"
                          }
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3.677em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "mord",
                          children: _jsx(_components.span, {
                            className: "mord",
                            children: "1"
                          })
                        })]
                      })]
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.686em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              }), _jsx(_components.span, {
                className: "mclose nulldelimiter"
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mop op-limits",
              children: _jsxs(_components.span, {
                className: "vlist-t vlist-t2",
                children: [_jsxs(_components.span, {
                  className: "vlist-r",
                  children: [_jsxs(_components.span, {
                    className: "vlist",
                    style: {
                      height: "1.8283em"
                    },
                    children: [_jsxs(_components.span, {
                      style: {
                        top: "-1.8829em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        className: "sizing reset-size6 size3 mtight",
                        children: _jsxs(_components.span, {
                          className: "mord mtight",
                          children: [_jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            children: "n"
                          }), _jsx(_components.span, {
                            className: "mrel mtight",
                            children: "="
                          }), _jsx(_components.span, {
                            className: "mord mtight",
                            children: "1"
                          })]
                        })
                      })]
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-3.05em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        children: _jsx(_components.span, {
                          className: "mop op-symbol large-op",
                          children: "∑"
                        })
                      })]
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-4.3em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        className: "sizing reset-size6 size3 mtight",
                        children: _jsx(_components.span, {
                          className: "mord mtight",
                          children: _jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            style: {
                              marginRight: "0.109em"
                            },
                            children: "N"
                          })
                        })
                      })]
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-s",
                    children: "​"
                  })]
                }), _jsx(_components.span, {
                  className: "vlist-r",
                  children: _jsx(_components.span, {
                    className: "vlist",
                    style: {
                      height: "1.2671em"
                    },
                    children: _jsx(_components.span, {})
                  })
                })]
              })
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "1"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsxs(_components.span, {
              className: "minner",
              children: [_jsx(_components.span, {
                className: "mopen delimcenter",
                style: {
                  top: "0em"
                },
                children: "["
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  children: "e"
                }), _jsx(_components.span, {
                  className: "msupsub",
                  children: _jsxs(_components.span, {
                    className: "vlist-t vlist-t2",
                    children: [_jsxs(_components.span, {
                      className: "vlist-r",
                      children: [_jsxs(_components.span, {
                        className: "vlist",
                        style: {
                          height: "0.7387em"
                        },
                        children: [_jsxs(_components.span, {
                          style: {
                            top: "-2.453em",
                            marginLeft: "0em",
                            marginRight: "0.05em"
                          },
                          children: [_jsx(_components.span, {
                            className: "pstrut",
                            style: {
                              height: "2.7em"
                            }
                          }), _jsx(_components.span, {
                            className: "sizing reset-size6 size3 mtight",
                            children: _jsx(_components.span, {
                              className: "mord mathnormal mtight",
                              children: "n"
                            })
                          })]
                        }), _jsxs(_components.span, {
                          style: {
                            top: "-3.113em",
                            marginRight: "0.05em"
                          },
                          children: [_jsx(_components.span, {
                            className: "pstrut",
                            style: {
                              height: "2.7em"
                            }
                          }), _jsx(_components.span, {
                            className: "sizing reset-size6 size3 mtight",
                            children: _jsx(_components.span, {
                              className: "mbin mtight",
                              children: "⋆"
                            })
                          })]
                        })]
                      }), _jsx(_components.span, {
                        className: "vlist-s",
                        children: "​"
                      })]
                    }), _jsx(_components.span, {
                      className: "vlist-r",
                      children: _jsx(_components.span, {
                        className: "vlist",
                        style: {
                          height: "0.247em"
                        },
                        children: _jsx(_components.span, {})
                      })
                    })]
                  })
                })]
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.2778em"
                }
              }), _jsx(_components.span, {
                className: "mrel",
                children: "∈"
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.2778em"
                }
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathcal",
                  style: {
                    marginRight: "0.0583em"
                  },
                  children: "C"
                }), _jsx(_components.span, {
                  className: "msupsub",
                  children: _jsxs(_components.span, {
                    className: "vlist-t vlist-t2",
                    children: [_jsxs(_components.span, {
                      className: "vlist-r",
                      children: [_jsx(_components.span, {
                        className: "vlist",
                        style: {
                          height: "0.3361em"
                        },
                        children: _jsxs(_components.span, {
                          style: {
                            top: "-2.55em",
                            marginLeft: "-0.0583em",
                            marginRight: "0.05em"
                          },
                          children: [_jsx(_components.span, {
                            className: "pstrut",
                            style: {
                              height: "2.7em"
                            }
                          }), _jsx(_components.span, {
                            className: "sizing reset-size6 size3 mtight",
                            children: _jsx(_components.span, {
                              className: "mord mathnormal mtight",
                              style: {
                                marginRight: "0.0315em"
                              },
                              children: "k"
                            })
                          })]
                        })
                      }), _jsx(_components.span, {
                        className: "vlist-s",
                        children: "​"
                      })]
                    }), _jsx(_components.span, {
                      className: "vlist-r",
                      children: _jsx(_components.span, {
                        className: "vlist",
                        style: {
                          height: "0.15em"
                        },
                        children: _jsx(_components.span, {})
                      })
                    })]
                  })
                })]
              }), _jsx(_components.span, {
                className: "mopen",
                children: "("
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  children: "m"
                }), _jsx(_components.span, {
                  className: "msupsub",
                  children: _jsxs(_components.span, {
                    className: "vlist-t vlist-t2",
                    children: [_jsxs(_components.span, {
                      className: "vlist-r",
                      children: [_jsx(_components.span, {
                        className: "vlist",
                        style: {
                          height: "0.1514em"
                        },
                        children: _jsxs(_components.span, {
                          style: {
                            top: "-2.55em",
                            marginLeft: "0em",
                            marginRight: "0.05em"
                          },
                          children: [_jsx(_components.span, {
                            className: "pstrut",
                            style: {
                              height: "2.7em"
                            }
                          }), _jsx(_components.span, {
                            className: "sizing reset-size6 size3 mtight",
                            children: _jsx(_components.span, {
                              className: "mord mathnormal mtight",
                              children: "n"
                            })
                          })]
                        })
                      }), _jsx(_components.span, {
                        className: "vlist-s",
                        children: "​"
                      })]
                    }), _jsx(_components.span, {
                      className: "vlist-r",
                      children: _jsx(_components.span, {
                        className: "vlist",
                        style: {
                          height: "0.15em"
                        },
                        children: _jsx(_components.span, {})
                      })
                    })]
                  })
                })]
              }), _jsx(_components.span, {
                className: "mpunct",
                children: ","
              }), _jsx(_components.span, {
                className: "mspace",
                style: {
                  marginRight: "0.1667em"
                }
              }), _jsxs(_components.span, {
                className: "mord",
                children: [_jsx(_components.span, {
                  className: "mord mathnormal",
                  children: "c"
                }), _jsx(_components.span, {
                  className: "msupsub",
                  children: _jsxs(_components.span, {
                    className: "vlist-t vlist-t2",
                    children: [_jsxs(_components.span, {
                      className: "vlist-r",
                      children: [_jsx(_components.span, {
                        className: "vlist",
                        style: {
                          height: "0.1514em"
                        },
                        children: _jsxs(_components.span, {
                          style: {
                            top: "-2.55em",
                            marginLeft: "0em",
                            marginRight: "0.05em"
                          },
                          children: [_jsx(_components.span, {
                            className: "pstrut",
                            style: {
                              height: "2.7em"
                            }
                          }), _jsx(_components.span, {
                            className: "sizing reset-size6 size3 mtight",
                            children: _jsx(_components.span, {
                              className: "mord mathnormal mtight",
                              children: "n"
                            })
                          })]
                        })
                      }), _jsx(_components.span, {
                        className: "vlist-s",
                        children: "​"
                      })]
                    }), _jsx(_components.span, {
                      className: "vlist-r",
                      children: _jsx(_components.span, {
                        className: "vlist",
                        style: {
                          height: "0.15em"
                        },
                        children: _jsx(_components.span, {})
                      })
                    })]
                  })
                })]
              }), _jsx(_components.span, {
                className: "mclose",
                children: ")"
              }), _jsx(_components.span, {
                className: "mclose delimcenter",
                style: {
                  top: "0em"
                },
                children: "]"
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsx(_components.p, {
      children: "A reranker cannot recover the gold concept if candidate generation drops it.\nCandidate recall is therefore measured before end-to-end accuracy, preferably at\nseveral budgets such as 10, 50, and 100."
    }), "\n", _jsx(_components.h2, {
      id: "what-lexical-retrieval-preserves",
      children: "What lexical retrieval preserves"
    }), "\n", _jsxs(_components.p, {
      children: ["A BM25-style index represents each concept by text fields: canonical name,\nsynonyms, code-system labels, and sometimes curated abbreviations. For query terms\n", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "q"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "q"
              })]
            })
          })
        }), _jsx(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.625em",
                verticalAlign: "-0.1944em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0359em"
              },
              children: "q"
            })]
          })
        })]
      }), ", a simplified BM25 contribution is"]
    }), "\n", _jsx(_components.span, {
      className: "katex-display",
      children: _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            display: "block",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "BM25"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "q"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  children: "D"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "IDF"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "q"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsxs(_components.mfrac, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "f"
                    }), _jsx(_components.mo, {
                      stretchy: "false",
                      children: "("
                    }), _jsx(_components.mi, {
                      children: "q"
                    }), _jsx(_components.mo, {
                      separator: "true",
                      children: ","
                    }), _jsx(_components.mi, {
                      children: "D"
                    }), _jsx(_components.mo, {
                      stretchy: "false",
                      children: ")"
                    }), _jsx(_components.mo, {
                      stretchy: "false",
                      children: "("
                    }), _jsxs(_components.msub, {
                      children: [_jsx(_components.mi, {
                        children: "k"
                      }), _jsx(_components.mn, {
                        children: "1"
                      })]
                    }), _jsx(_components.mo, {
                      children: "+"
                    }), _jsx(_components.mn, {
                      children: "1"
                    }), _jsx(_components.mo, {
                      stretchy: "false",
                      children: ")"
                    })]
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "f"
                    }), _jsx(_components.mo, {
                      stretchy: "false",
                      children: "("
                    }), _jsx(_components.mi, {
                      children: "q"
                    }), _jsx(_components.mo, {
                      separator: "true",
                      children: ","
                    }), _jsx(_components.mi, {
                      children: "D"
                    }), _jsx(_components.mo, {
                      stretchy: "false",
                      children: ")"
                    }), _jsx(_components.mo, {
                      children: "+"
                    }), _jsxs(_components.msub, {
                      children: [_jsx(_components.mi, {
                        children: "k"
                      }), _jsx(_components.mn, {
                        children: "1"
                      })]
                    }), _jsxs(_components.mrow, {
                      children: [_jsx(_components.mo, {
                        fence: "true",
                        children: "("
                      }), _jsx(_components.mn, {
                        children: "1"
                      }), _jsx(_components.mo, {
                        children: "−"
                      }), _jsx(_components.mi, {
                        children: "b"
                      }), _jsx(_components.mo, {
                        children: "+"
                      }), _jsx(_components.mi, {
                        children: "b"
                      }), _jsxs(_components.mfrac, {
                        children: [_jsxs(_components.mrow, {
                          children: [_jsx(_components.mi, {
                            mathvariant: "normal",
                            children: "∣"
                          }), _jsx(_components.mi, {
                            children: "D"
                          }), _jsx(_components.mi, {
                            mathvariant: "normal",
                            children: "∣"
                          })]
                        }), _jsx(_components.mi, {
                          mathvariant: "normal",
                          children: "avgdl"
                        }), _jsx(_components.mo, {
                          children: "⁡"
                        })]
                      }), _jsx(_components.mo, {
                        fence: "true",
                        children: ")"
                      })]
                    })]
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\operatorname{BM25}(q,D)\n=\n\\operatorname{IDF}(q)\n\\frac{\nf(q,D)(k_1+1)\n}{\nf(q,D)+k_1\\left(1-b+b\\frac{|D|}{\\operatorname{avgdl}}\\right)\n}."
              })]
            })
          })
        }), _jsxs(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: [_jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsx(_components.span, {
              className: "mop",
              children: _jsx(_components.span, {
                className: "mord mathrm",
                children: "BM25"
              })
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0359em"
              },
              children: "q"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0278em"
              },
              children: "D"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            }), _jsx(_components.span, {
              className: "mrel",
              children: "="
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            })]
          }), _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "3.117em",
                verticalAlign: "-1.69em"
              }
            }), _jsx(_components.span, {
              className: "mop",
              children: _jsx(_components.span, {
                className: "mord mathrm",
                children: "IDF"
              })
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0359em"
              },
              children: "q"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mopen nulldelimiter"
              }), _jsx(_components.span, {
                className: "mfrac",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsxs(_components.span, {
                      className: "vlist",
                      style: {
                        height: "1.427em"
                      },
                      children: [_jsxs(_components.span, {
                        style: {
                          top: "-2.11em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3.15em"
                          }
                        }), _jsxs(_components.span, {
                          className: "mord",
                          children: [_jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.1076em"
                            },
                            children: "f"
                          }), _jsx(_components.span, {
                            className: "mopen",
                            children: "("
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.0359em"
                            },
                            children: "q"
                          }), _jsx(_components.span, {
                            className: "mpunct",
                            children: ","
                          }), _jsx(_components.span, {
                            className: "mspace",
                            style: {
                              marginRight: "0.1667em"
                            }
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.0278em"
                            },
                            children: "D"
                          }), _jsx(_components.span, {
                            className: "mclose",
                            children: ")"
                          }), _jsx(_components.span, {
                            className: "mspace",
                            style: {
                              marginRight: "0.2222em"
                            }
                          }), _jsx(_components.span, {
                            className: "mbin",
                            children: "+"
                          }), _jsx(_components.span, {
                            className: "mspace",
                            style: {
                              marginRight: "0.2222em"
                            }
                          }), _jsxs(_components.span, {
                            className: "mord",
                            children: [_jsx(_components.span, {
                              className: "mord mathnormal",
                              style: {
                                marginRight: "0.0315em"
                              },
                              children: "k"
                            }), _jsx(_components.span, {
                              className: "msupsub",
                              children: _jsxs(_components.span, {
                                className: "vlist-t vlist-t2",
                                children: [_jsxs(_components.span, {
                                  className: "vlist-r",
                                  children: [_jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.3011em"
                                    },
                                    children: _jsxs(_components.span, {
                                      style: {
                                        top: "-2.55em",
                                        marginLeft: "-0.0315em",
                                        marginRight: "0.05em"
                                      },
                                      children: [_jsx(_components.span, {
                                        className: "pstrut",
                                        style: {
                                          height: "2.7em"
                                        }
                                      }), _jsx(_components.span, {
                                        className: "sizing reset-size6 size3 mtight",
                                        children: _jsx(_components.span, {
                                          className: "mord mtight",
                                          children: "1"
                                        })
                                      })]
                                    })
                                  }), _jsx(_components.span, {
                                    className: "vlist-s",
                                    children: "​"
                                  })]
                                }), _jsx(_components.span, {
                                  className: "vlist-r",
                                  children: _jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.15em"
                                    },
                                    children: _jsx(_components.span, {})
                                  })
                                })]
                              })
                            })]
                          }), _jsx(_components.span, {
                            className: "mspace",
                            style: {
                              marginRight: "0.1667em"
                            }
                          }), _jsxs(_components.span, {
                            className: "minner",
                            children: [_jsx(_components.span, {
                              className: "mopen delimcenter",
                              style: {
                                top: "0em"
                              },
                              children: _jsx(_components.span, {
                                className: "delimsizing size2",
                                children: "("
                              })
                            }), _jsx(_components.span, {
                              className: "mord",
                              children: "1"
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.2222em"
                              }
                            }), _jsx(_components.span, {
                              className: "mbin",
                              children: "−"
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.2222em"
                              }
                            }), _jsx(_components.span, {
                              className: "mord mathnormal",
                              children: "b"
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.2222em"
                              }
                            }), _jsx(_components.span, {
                              className: "mbin",
                              children: "+"
                            }), _jsx(_components.span, {
                              className: "mspace",
                              style: {
                                marginRight: "0.2222em"
                              }
                            }), _jsx(_components.span, {
                              className: "mord mathnormal",
                              children: "b"
                            }), _jsxs(_components.span, {
                              className: "mord",
                              children: [_jsx(_components.span, {
                                className: "mopen nulldelimiter"
                              }), _jsx(_components.span, {
                                className: "mfrac",
                                children: _jsxs(_components.span, {
                                  className: "vlist-t vlist-t2",
                                  children: [_jsxs(_components.span, {
                                    className: "vlist-r",
                                    children: [_jsxs(_components.span, {
                                      className: "vlist",
                                      style: {
                                        height: "1.01em"
                                      },
                                      children: [_jsxs(_components.span, {
                                        style: {
                                          top: "-2.655em"
                                        },
                                        children: [_jsx(_components.span, {
                                          className: "pstrut",
                                          style: {
                                            height: "3em"
                                          }
                                        }), _jsx(_components.span, {
                                          className: "sizing reset-size6 size3 mtight",
                                          children: _jsx(_components.span, {
                                            className: "mord mtight",
                                            children: _jsx(_components.span, {
                                              className: "mop mtight",
                                              children: _jsx(_components.span, {
                                                className: "mord mathrm mtight",
                                                children: "avgdl"
                                              })
                                            })
                                          })
                                        })]
                                      }), _jsxs(_components.span, {
                                        style: {
                                          top: "-3.23em"
                                        },
                                        children: [_jsx(_components.span, {
                                          className: "pstrut",
                                          style: {
                                            height: "3em"
                                          }
                                        }), _jsx(_components.span, {
                                          className: "frac-line",
                                          style: {
                                            borderBottomWidth: "0.04em"
                                          }
                                        })]
                                      }), _jsxs(_components.span, {
                                        style: {
                                          top: "-3.485em"
                                        },
                                        children: [_jsx(_components.span, {
                                          className: "pstrut",
                                          style: {
                                            height: "3em"
                                          }
                                        }), _jsx(_components.span, {
                                          className: "sizing reset-size6 size3 mtight",
                                          children: _jsxs(_components.span, {
                                            className: "mord mtight",
                                            children: [_jsx(_components.span, {
                                              className: "mord mtight",
                                              children: "∣"
                                            }), _jsx(_components.span, {
                                              className: "mord mathnormal mtight",
                                              style: {
                                                marginRight: "0.0278em"
                                              },
                                              children: "D"
                                            }), _jsx(_components.span, {
                                              className: "mord mtight",
                                              children: "∣"
                                            })]
                                          })
                                        })]
                                      })]
                                    }), _jsx(_components.span, {
                                      className: "vlist-s",
                                      children: "​"
                                    })]
                                  }), _jsx(_components.span, {
                                    className: "vlist-r",
                                    children: _jsx(_components.span, {
                                      className: "vlist",
                                      style: {
                                        height: "0.4811em"
                                      },
                                      children: _jsx(_components.span, {})
                                    })
                                  })]
                                })
                              }), _jsx(_components.span, {
                                className: "mclose nulldelimiter"
                              })]
                            }), _jsx(_components.span, {
                              className: "mclose delimcenter",
                              style: {
                                top: "0em"
                              },
                              children: _jsx(_components.span, {
                                className: "delimsizing size2",
                                children: ")"
                              })
                            })]
                          })]
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3.38em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3.15em"
                          }
                        }), _jsx(_components.span, {
                          className: "frac-line",
                          style: {
                            borderBottomWidth: "0.04em"
                          }
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3.827em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3.15em"
                          }
                        }), _jsxs(_components.span, {
                          className: "mord",
                          children: [_jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.1076em"
                            },
                            children: "f"
                          }), _jsx(_components.span, {
                            className: "mopen",
                            children: "("
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.0359em"
                            },
                            children: "q"
                          }), _jsx(_components.span, {
                            className: "mpunct",
                            children: ","
                          }), _jsx(_components.span, {
                            className: "mspace",
                            style: {
                              marginRight: "0.1667em"
                            }
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.0278em"
                            },
                            children: "D"
                          }), _jsx(_components.span, {
                            className: "mclose",
                            children: ")"
                          }), _jsx(_components.span, {
                            className: "mopen",
                            children: "("
                          }), _jsxs(_components.span, {
                            className: "mord",
                            children: [_jsx(_components.span, {
                              className: "mord mathnormal",
                              style: {
                                marginRight: "0.0315em"
                              },
                              children: "k"
                            }), _jsx(_components.span, {
                              className: "msupsub",
                              children: _jsxs(_components.span, {
                                className: "vlist-t vlist-t2",
                                children: [_jsxs(_components.span, {
                                  className: "vlist-r",
                                  children: [_jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.3011em"
                                    },
                                    children: _jsxs(_components.span, {
                                      style: {
                                        top: "-2.55em",
                                        marginLeft: "-0.0315em",
                                        marginRight: "0.05em"
                                      },
                                      children: [_jsx(_components.span, {
                                        className: "pstrut",
                                        style: {
                                          height: "2.7em"
                                        }
                                      }), _jsx(_components.span, {
                                        className: "sizing reset-size6 size3 mtight",
                                        children: _jsx(_components.span, {
                                          className: "mord mtight",
                                          children: "1"
                                        })
                                      })]
                                    })
                                  }), _jsx(_components.span, {
                                    className: "vlist-s",
                                    children: "​"
                                  })]
                                }), _jsx(_components.span, {
                                  className: "vlist-r",
                                  children: _jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.15em"
                                    },
                                    children: _jsx(_components.span, {})
                                  })
                                })]
                              })
                            })]
                          }), _jsx(_components.span, {
                            className: "mspace",
                            style: {
                              marginRight: "0.2222em"
                            }
                          }), _jsx(_components.span, {
                            className: "mbin",
                            children: "+"
                          }), _jsx(_components.span, {
                            className: "mspace",
                            style: {
                              marginRight: "0.2222em"
                            }
                          }), _jsx(_components.span, {
                            className: "mord",
                            children: "1"
                          }), _jsx(_components.span, {
                            className: "mclose",
                            children: ")"
                          })]
                        })]
                      })]
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "1.69em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              }), _jsx(_components.span, {
                className: "mclose nulldelimiter"
              })]
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsx(_components.p, {
      children: "The score rewards exact term overlap, especially for rare terms, while controlling\nfor repeated terms and document length."
    }), "\n", _jsx(_components.p, {
      children: "For medical catalogues, this behaviour has valuable properties:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "rare drug stems, units, and anatomical terms remain decisive;"
      }), "\n", _jsx(_components.li, {
        children: "results can be explained by matching tokens;"
      }), "\n", _jsx(_components.li, {
        children: "new catalogue entries are searchable without model retraining;"
      }), "\n", _jsx(_components.li, {
        children: "field boosts can preserve the authority of canonical names over broad synonyms;"
      }), "\n", _jsx(_components.li, {
        children: "CPU indexing and querying are mature and inexpensive."
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "Its weakness is equally clear. “High blood pressure” and “hypertension” share no\ncontent word. Vietnamese clinical shorthand may not overlap an English terminology\nlabel. Tokenization can separate codes, units, and punctuation in harmful ways."
    }), "\n", _jsx(Callout, {
      tone: "insight",
      title: "Normalization is part of the lexical model",
      children: _jsx(_components.p, {
        children: "Unicode normalization, case folding, abbreviation expansion, unit canonicalization,\nand medically aware tokenization can improve lexical retrieval more than swapping\none ranking formula for another. Version and evaluate these transformations."
      })
    }), "\n", _jsx(_components.h2, {
      id: "what-dense-retrieval-learns",
      children: "What dense retrieval learns"
    }), "\n", _jsx(_components.p, {
      children: "A dual encoder maps the mention-context query and each catalogue entry into a shared\nvector space:"
    }), "\n", _jsx(_components.span, {
      className: "katex-display",
      children: _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            display: "block",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mi, {
                  mathvariant: "bold",
                  children: "q"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "f"
                  }), _jsx(_components.mi, {
                    children: "θ"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "m"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  children: "c"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mspace, {
                  width: "2em"
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    mathvariant: "bold",
                    children: "v"
                  }), _jsx(_components.mi, {
                    children: "e"
                  })]
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "g"
                  }), _jsx(_components.mi, {
                    children: "ϕ"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "e"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\mathbf{q}=f_\\theta(m,c),\n\\qquad\n\\mathbf{v}_e=g_\\phi(e)."
              })]
            })
          })
        }), _jsxs(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: [_jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.6389em",
                verticalAlign: "-0.1944em"
              }
            }), _jsx(_components.span, {
              className: "mord mathbf",
              children: "q"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            }), _jsx(_components.span, {
              className: "mrel",
              children: "="
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            })]
          }), _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.1076em"
                },
                children: "f"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.3361em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.55em",
                          marginLeft: "-0.1076em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            style: {
                              marginRight: "0.0278em"
                            },
                            children: "θ"
                          })
                        })]
                      })
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.15em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "m"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "c"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "2em"
              }
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathbf",
                style: {
                  marginRight: "0.016em"
                },
                children: "v"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.1514em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.55em",
                          marginLeft: "-0.016em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            children: "e"
                          })
                        })]
                      })
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.15em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            }), _jsx(_components.span, {
              className: "mrel",
              children: "="
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            })]
          }), _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "1.0361em",
                verticalAlign: "-0.2861em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathnormal",
                style: {
                  marginRight: "0.0359em"
                },
                children: "g"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.3361em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.55em",
                          marginLeft: "-0.0359em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            children: "ϕ"
                          })
                        })]
                      })
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.2861em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "e"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsx(_components.p, {
      children: "With normalized vectors, retrieval uses cosine similarity:"
    }), "\n", _jsx(_components.span, {
      className: "katex-display",
      children: _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            display: "block",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsxs(_components.msub, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      mathvariant: "normal",
                      children: "score"
                    }), _jsx(_components.mo, {
                      children: "⁡"
                    })]
                  }), _jsx(_components.mtext, {
                    children: "dense"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "m"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  children: "c"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  children: "e"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.msup, {
                  children: [_jsx(_components.mi, {
                    mathvariant: "bold",
                    children: "q"
                  }), _jsx(_components.mi, {
                    mathvariant: "normal",
                    children: "⊤"
                  })]
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    mathvariant: "bold",
                    children: "v"
                  }), _jsx(_components.mi, {
                    children: "e"
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\operatorname{score}_{\\text{dense}}(m,c,e)\n=\n\\mathbf{q}^{\\top}\\mathbf{v}_e."
              })]
            })
          })
        }), _jsxs(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: [_jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsxs(_components.span, {
              className: "mop",
              children: [_jsx(_components.span, {
                className: "mop",
                children: _jsx(_components.span, {
                  className: "mord mathrm",
                  children: "score"
                })
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.3361em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.55em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsx(_components.span, {
                            className: "mord mtight",
                            children: _jsx(_components.span, {
                              className: "mord text mtight",
                              children: _jsx(_components.span, {
                                className: "mord mtight",
                                children: "dense"
                              })
                            })
                          })
                        })]
                      })
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.15em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "m"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "c"
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "e"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            }), _jsx(_components.span, {
              className: "mrel",
              children: "="
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            })]
          }), _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "1.0935em",
                verticalAlign: "-0.1944em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathbf",
                children: "q"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsx(_components.span, {
                  className: "vlist-t",
                  children: _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.8991em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-3.113em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsx(_components.span, {
                            className: "mord mtight",
                            children: _jsx(_components.span, {
                              className: "mord mtight",
                              children: "⊤"
                            })
                          })
                        })]
                      })
                    })
                  })
                })
              })]
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord mathbf",
                style: {
                  marginRight: "0.016em"
                },
                children: "v"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.1514em"
                      },
                      children: _jsxs(_components.span, {
                        style: {
                          top: "-2.55em",
                          marginLeft: "-0.016em",
                          marginRight: "0.05em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "2.7em"
                          }
                        }), _jsx(_components.span, {
                          className: "sizing reset-size6 size3 mtight",
                          children: _jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            children: "e"
                          })
                        })]
                      })
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.15em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsx(_components.p, {
      children: "Catalogue vectors are computed offline and stored in an approximate nearest\nneighbour index. The query encoder runs online."
    }), "\n", _jsx(_components.p, {
      children: "Dense retrieval can connect synonyms, translations, and contextual paraphrases\nwithout explicit overlap. Context can disambiguate a short mention: “cold” near\nsymptom language differs from “cold” in a storage instruction. Fine-tuning on\nmention–concept pairs can adapt the geometry to a target corpus."
    }), "\n", _jsx(_components.p, {
      children: "However, embedding similarity is a compressed signal. Concepts in the same\nsemantic neighbourhood can be dangerously close even when they differ in an\nattribute essential to coding. Training data may also teach popularity priors:\nfrequent concepts crowd out a rare but lexically exact answer."
    }), "\n", _jsx(_components.h2, {
      id: "failure-modes-are-complementary",
      children: "Failure modes are complementary"
    }), "\n", _jsxs(_components.table, {
      children: [_jsx(_components.thead, {
        children: _jsxs(_components.tr, {
          children: [_jsx(_components.th, {
            children: "Case"
          }), _jsx(_components.th, {
            children: "Lexical retriever"
          }), _jsx(_components.th, {
            children: "Dense retriever"
          })]
        })
      }), _jsxs(_components.tbody, {
        children: [_jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "exact rare synonym"
          }), _jsx(_components.td, {
            children: "usually strong"
          }), _jsx(_components.td, {
            children: "may prefer a frequent neighbour"
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "paraphrase with no shared terms"
          }), _jsx(_components.td, {
            children: "often misses"
          }), _jsx(_components.td, {
            children: "usually stronger"
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "short ambiguous abbreviation"
          }), _jsx(_components.td, {
            children: "brittle without expansion"
          }), _jsx(_components.td, {
            children: "context may help"
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "dosage form or route qualifier"
          }), _jsx(_components.td, {
            children: "preserves exact qualifier"
          }), _jsx(_components.td, {
            children: "may smooth it away"
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "misspelling or OCR noise"
          }), _jsx(_components.td, {
            children: "depends on fuzzy matching"
          }), _jsx(_components.td, {
            children: "can be tolerant"
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "unseen new concept"
          }), _jsx(_components.td, {
            children: "index immediately"
          }), _jsx(_components.td, {
            children: "embedding works, but training has no examples"
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "code-like token"
          }), _jsx(_components.td, {
            children: "strong with correct analyzer"
          }), _jsx(_components.td, {
            children: "often poorly represented"
          })]
        })]
      })]
    }), "\n", _jsx(_components.p, {
      children: "These are hypotheses to verify on the target data, not universal outcomes. A model\npretrained primarily on English prose may behave differently on Vietnamese notes\nand bilingual terminology entries."
    }), "\n", _jsx(_components.h2, {
      id: "hybrid-candidate-generation",
      children: "Hybrid candidate generation"
    }), "\n", _jsx(_components.p, {
      children: "The simplest useful hybrid takes the union of top candidates from both systems,\nthen reranks them. If the budget is fixed, combine ranks rather than raw scores:\nBM25 and cosine values have unrelated scales and drift across queries."
    }), "\n", _jsx(_components.p, {
      children: "Reciprocal rank fusion assigns"
    }), "\n", _jsx(_components.span, {
      className: "katex-display",
      children: _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            display: "block",
            children: _jsxs(_components.semantics, {
              children: [_jsxs(_components.mrow, {
                children: [_jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "RRF"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "e"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.munder, {
                  children: [_jsx(_components.mo, {
                    children: "∑"
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "r"
                    }), _jsx(_components.mo, {
                      children: "∈"
                    }), _jsx(_components.mo, {
                      stretchy: "false",
                      children: "{"
                    }), _jsx(_components.mtext, {
                      children: "lex"
                    }), _jsx(_components.mo, {
                      separator: "true",
                      children: ","
                    }), _jsx(_components.mtext, {
                      children: "dense"
                    }), _jsx(_components.mo, {
                      stretchy: "false",
                      children: "}"
                    })]
                  })]
                }), _jsxs(_components.mfrac, {
                  children: [_jsx(_components.mn, {
                    children: "1"
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "κ"
                    }), _jsx(_components.mo, {
                      children: "+"
                    }), _jsxs(_components.msub, {
                      children: [_jsxs(_components.mrow, {
                        children: [_jsx(_components.mi, {
                          mathvariant: "normal",
                          children: "rank"
                        }), _jsx(_components.mo, {
                          children: "⁡"
                        })]
                      }), _jsx(_components.mi, {
                        children: "r"
                      })]
                    }), _jsx(_components.mo, {
                      stretchy: "false",
                      children: "("
                    }), _jsx(_components.mi, {
                      children: "e"
                    }), _jsx(_components.mo, {
                      stretchy: "false",
                      children: ")"
                    })]
                  })]
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\operatorname{RRF}(e)\n=\n\\sum_{r\\in\\{\\text{lex},\\text{dense}\\}}\n\\frac{1}{\\kappa+\\operatorname{rank}_r(e)},"
              })]
            })
          })
        }), _jsxs(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: [_jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsx(_components.span, {
              className: "mop",
              children: _jsx(_components.span, {
                className: "mord mathrm",
                children: "RRF"
              })
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "e"
            }), _jsx(_components.span, {
              className: "mclose",
              children: ")"
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            }), _jsx(_components.span, {
              className: "mrel",
              children: "="
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.2778em"
              }
            })]
          }), _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "2.8374em",
                verticalAlign: "-1.516em"
              }
            }), _jsx(_components.span, {
              className: "mop op-limits",
              children: _jsxs(_components.span, {
                className: "vlist-t vlist-t2",
                children: [_jsxs(_components.span, {
                  className: "vlist-r",
                  children: [_jsxs(_components.span, {
                    className: "vlist",
                    style: {
                      height: "1.05em"
                    },
                    children: [_jsxs(_components.span, {
                      style: {
                        top: "-1.809em",
                        marginLeft: "0em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        className: "sizing reset-size6 size3 mtight",
                        children: _jsxs(_components.span, {
                          className: "mord mtight",
                          children: [_jsx(_components.span, {
                            className: "mord mathnormal mtight",
                            style: {
                              marginRight: "0.0278em"
                            },
                            children: "r"
                          }), _jsx(_components.span, {
                            className: "mrel mtight",
                            children: "∈"
                          }), _jsx(_components.span, {
                            className: "mopen mtight",
                            children: "{"
                          }), _jsx(_components.span, {
                            className: "mord text mtight",
                            children: _jsx(_components.span, {
                              className: "mord mtight",
                              children: "lex"
                            })
                          }), _jsx(_components.span, {
                            className: "mpunct mtight",
                            children: ","
                          }), _jsx(_components.span, {
                            className: "mord text mtight",
                            children: _jsx(_components.span, {
                              className: "mord mtight",
                              children: "dense"
                            })
                          }), _jsx(_components.span, {
                            className: "mclose mtight",
                            children: "}"
                          })]
                        })
                      })]
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-3.05em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3.05em"
                        }
                      }), _jsx(_components.span, {
                        children: _jsx(_components.span, {
                          className: "mop op-symbol large-op",
                          children: "∑"
                        })
                      })]
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-s",
                    children: "​"
                  })]
                }), _jsx(_components.span, {
                  className: "vlist-r",
                  children: _jsx(_components.span, {
                    className: "vlist",
                    style: {
                      height: "1.516em"
                    },
                    children: _jsx(_components.span, {})
                  })
                })]
              })
            }), _jsx(_components.span, {
              className: "mspace",
              style: {
                marginRight: "0.1667em"
              }
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mopen nulldelimiter"
              }), _jsx(_components.span, {
                className: "mfrac",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsxs(_components.span, {
                      className: "vlist",
                      style: {
                        height: "1.3214em"
                      },
                      children: [_jsxs(_components.span, {
                        style: {
                          top: "-2.314em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsxs(_components.span, {
                          className: "mord",
                          children: [_jsx(_components.span, {
                            className: "mord mathnormal",
                            children: "κ"
                          }), _jsx(_components.span, {
                            className: "mspace",
                            style: {
                              marginRight: "0.2222em"
                            }
                          }), _jsx(_components.span, {
                            className: "mbin",
                            children: "+"
                          }), _jsx(_components.span, {
                            className: "mspace",
                            style: {
                              marginRight: "0.2222em"
                            }
                          }), _jsxs(_components.span, {
                            className: "mop",
                            children: [_jsx(_components.span, {
                              className: "mop",
                              children: _jsx(_components.span, {
                                className: "mord mathrm",
                                children: "rank"
                              })
                            }), _jsx(_components.span, {
                              className: "msupsub",
                              children: _jsxs(_components.span, {
                                className: "vlist-t vlist-t2",
                                children: [_jsxs(_components.span, {
                                  className: "vlist-r",
                                  children: [_jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.1514em"
                                    },
                                    children: _jsxs(_components.span, {
                                      style: {
                                        top: "-2.55em",
                                        marginRight: "0.05em"
                                      },
                                      children: [_jsx(_components.span, {
                                        className: "pstrut",
                                        style: {
                                          height: "2.7em"
                                        }
                                      }), _jsx(_components.span, {
                                        className: "sizing reset-size6 size3 mtight",
                                        children: _jsx(_components.span, {
                                          className: "mord mathnormal mtight",
                                          style: {
                                            marginRight: "0.0278em"
                                          },
                                          children: "r"
                                        })
                                      })]
                                    })
                                  }), _jsx(_components.span, {
                                    className: "vlist-s",
                                    children: "​"
                                  })]
                                }), _jsx(_components.span, {
                                  className: "vlist-r",
                                  children: _jsx(_components.span, {
                                    className: "vlist",
                                    style: {
                                      height: "0.15em"
                                    },
                                    children: _jsx(_components.span, {})
                                  })
                                })]
                              })
                            })]
                          }), _jsx(_components.span, {
                            className: "mopen",
                            children: "("
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            children: "e"
                          }), _jsx(_components.span, {
                            className: "mclose",
                            children: ")"
                          })]
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3.23em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "frac-line",
                          style: {
                            borderBottomWidth: "0.04em"
                          }
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3.677em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "mord",
                          children: _jsx(_components.span, {
                            className: "mord",
                            children: "1"
                          })
                        })]
                      })]
                    }), _jsx(_components.span, {
                      className: "vlist-s",
                      children: "​"
                    })]
                  }), _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.936em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              }), _jsx(_components.span, {
                className: "mclose nulldelimiter"
              })]
            }), _jsx(_components.span, {
              className: "mpunct",
              children: ","
            })]
          })]
        })]
      })
    }), "\n", _jsxs(_components.p, {
      children: ["where absent entries contribute zero and ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "κ"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\kappa"
              })]
            })
          })
        }), _jsx(_components.span, {
          className: "katex-html",
          "aria-hidden": "true",
          children: _jsxs(_components.span, {
            className: "base",
            children: [_jsx(_components.span, {
              className: "strut",
              style: {
                height: "0.4306em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "κ"
            })]
          })
        })]
      }), " dampens the advantage of the\nfirst few ranks."]
    }), "\n", _jsx(Algorithm, {
      title: "Hybrid medical concept candidates",
      children: _jsxs(_components.figure, {
        "data-rehype-pretty-code-figure": "",
        children: [_jsx(_components.figcaption, {
          "data-rehype-pretty-code-title": "",
          "data-language": "text",
          "data-theme": "github-dark-dimmed",
          children: "Candidate fusion — pseudocode"
        }), _jsx(_components.pre, {
          tabIndex: "0",
          "data-language": "text",
          "data-theme": "github-dark-dimmed",
          children: _jsxs(_components.code, {
            "data-line-numbers": "",
            "data-language": "text",
            "data-theme": "github-dark-dimmed",
            style: {
              display: "grid"
            },
            "data-line-numbers-max-digits": "2",
            children: [_jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "lexical ← BM25.search(normalize(mention), top_k = 100)"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "dense   ← ANN.search(encode(mention, context), top_k = 100)"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: " "
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "for each concept in union(lexical, dense):"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "    score[concept] ← 0"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "    if concept in lexical:"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "        score[concept] += 1 / (κ + rank_lexical[concept])"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "    if concept in dense:"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "        score[concept] += 1 / (κ + rank_dense[concept])"
              })
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: " "
            }), "\n", _jsx(_components.span, {
              "data-line": "",
              children: _jsx(_components.span, {
                children: "return top 50 concepts by score, with both source ranks attached"
              })
            })]
          })
        })]
      })
    }), "\n", _jsx(_components.p, {
      children: "Keep provenance—the source rank and score from each retriever—as reranker features\nand debugging fields. A cross-encoder can then read the mention context alongside\neach candidate name and synonyms, while exact-match flags preserve lexical\nevidence."
    }), "\n", _jsx(Figure, {
      number: "1",
      caption: "A two-channel linker. Lexical and dense retrievers independently search the same terminology, rank fusion preserves recall, and a context-aware reranker selects or abstains.",
      children: _jsxs("div", {
        className: "retrieval-pipeline",
        role: "img",
        "aria-label": "Mention branches into lexical and dense retrieval, candidates are fused and reranked",
        children: [_jsx("span", {
          className: "retrieval-query",
          children: "mention + context"
        }), _jsx("span", {
          "aria-hidden": "true",
          children: "↙"
        }), _jsxs("div", {
          children: [_jsx("b", {
            children: "Lexical"
          }), _jsx("small", {
            children: "tokens · aliases · codes"
          })]
        }), _jsxs("div", {
          children: [_jsx("b", {
            children: "Dense"
          }), _jsx("small", {
            children: "dual encoder · ANN"
          })]
        }), _jsx("span", {
          "aria-hidden": "true",
          children: "↘"
        }), _jsx("span", {
          className: "retrieval-fusion",
          children: "rank fusion → cross-encoder → concept / abstain"
        })]
      })
    }), "\n", _jsx(_components.h2, {
      id: "index-design-is-an-experiment",
      children: "Index design is an experiment"
    }), "\n", _jsx(_components.p, {
      children: "A concept is rarely represented by one string. Possible fields include:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "preferred name;"
      }), "\n", _jsx(_components.li, {
        children: "synonyms and abbreviations;"
      }), "\n", _jsx(_components.li, {
        children: "parent terminology labels;"
      }), "\n", _jsx(_components.li, {
        children: "semantic type;"
      }), "\n", _jsx(_components.li, {
        children: "definition;"
      }), "\n", _jsx(_components.li, {
        children: "code and source vocabulary."
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "Blindly concatenating every field can hurt both systems. Lexical queries may match\ngeneric definition words. Dense embeddings may be dominated by a long definition\nand lose the short canonical name."
    }), "\n", _jsx(_components.p, {
      children: "For lexical retrieval, index separate fields with explicit boosts. For dense\nretrieval, test one vector per synonym versus one vector per concept. Synonym-level\nvectors increase index size but prevent an uncommon alias from being averaged away.\nDeduplicate concept identifiers after retrieval."
    }), "\n", _jsx(_components.h2, {
      id: "evaluation-that-reveals-the-bottleneck",
      children: "Evaluation that reveals the bottleneck"
    }), "\n", _jsx(_components.p, {
      children: "Report more than end-to-end top-1 accuracy:"
    }), "\n", _jsx(Metric, {
      label: "Candidate Recall@k",
      value: "gold ∈ top-k",
      note: "Upper bound for reranking"
    }), "\n", _jsx(Metric, {
      label: "MRR",
      value: "mean 1 / rank",
      note: "Rewards early retrieval"
    }), "\n", _jsx(Metric, {
      label: "Abstention",
      value: "risk–coverage",
      note: "For unsupported mentions"
    }), "\n", _jsx(_components.p, {
      children: "Slice these metrics by:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "exact normalized synonym match versus no match;"
      }), "\n", _jsx(_components.li, {
        children: "seen versus unseen mention surface;"
      }), "\n", _jsx(_components.li, {
        children: "abbreviation and misspelling;"
      }), "\n", _jsx(_components.li, {
        children: "language and code system;"
      }), "\n", _jsx(_components.li, {
        children: "concept frequency;"
      }), "\n", _jsx(_components.li, {
        children: "mention length;"
      }), "\n", _jsx(_components.li, {
        children: "whether context is needed for disambiguation."
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "Evaluate the union oracle as well: how often does either system retrieve the gold\nconcept? If union recall barely exceeds the better single system, fusion adds\nlatency without complementary evidence. If it rises substantially, reranking is the\nnext bottleneck."
    }), "\n", _jsx(Callout, {
      tone: "warning",
      title: "Catalogue leakage",
      children: _jsx(_components.p, {
        children: "Split by document and patient as required, but also inspect mention and concept\noverlap. A random mention split can make dense retrieval look like memorization is\ngeneralization. Report performance on unseen surface forms and, when the use case\nrequires it, unseen concepts."
      })
    }), "\n", _jsx(_components.h2, {
      id: "a-practical-development-order",
      children: "A practical development order"
    }), "\n", _jsxs(_components.ol, {
      children: ["\n", _jsx(_components.li, {
        children: "Build a normalized exact/synonym matcher as a transparent baseline."
      }), "\n", _jsx(_components.li, {
        children: "Add a BM25 index with field-aware analysis and inspect missed gold synonyms."
      }), "\n", _jsx(_components.li, {
        children: "Establish Recall@k and slice reports before training a dense model."
      }), "\n", _jsx(_components.li, {
        children: "Add a pretrained dense retriever and log lexical/dense disagreement."
      }), "\n", _jsx(_components.li, {
        children: "Fine-tune with hard negatives that share semantic type or lexical tokens."
      }), "\n", _jsx(_components.li, {
        children: "Fuse candidates by rank and train a cross-encoder reranker."
      }), "\n", _jsx(_components.li, {
        children: "Calibrate an abstention decision for mentions outside the terminology."
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "Hard negatives matter. Random concepts are too easy: the model learns broad\nsemantic type while ignoring attributes. Useful negatives include sibling concepts,\nsame drug with a different form, overlapping lexical names, and high-ranked mistakes\nfrom the current retriever."
    }), "\n", _jsx(_components.h2, {
      id: "choosing-a-system",
      children: "Choosing a system"
    }), "\n", _jsx(_components.p, {
      children: "Use lexical retrieval alone when terminology coverage is strong, mentions are\nclean, latency is strict, and explanations matter. Dense retrieval becomes valuable\nwhen paraphrase, multilingual text, and context-driven ambiguity dominate."
    }), "\n", _jsx(_components.p, {
      children: "For noisy clinical entity linking, a hybrid is often the most defensible starting\npoint—not because two models are automatically better, but because exact lexical\nevidence and learned semantic evidence make different, inspectable mistakes. The\nright candidate generator is the one whose complementarity survives slice-level\nevaluation on the actual notes."
    }), "\n", _jsx(_components.h2, {
      id: "references",
      children: "References"
    }), "\n", _jsx(References, {
      title: "Selected references",
      children: _jsxs(_components.ol, {
        children: ["\n", _jsxs(_components.li, {
          children: ["Robertson and Zaragoza. “The Probabilistic Relevance Framework: BM25 and Beyond.” ", _jsx(_components.em, {
            children: "Foundations and Trends in Information Retrieval"
          }), ", 2009."]
        }), "\n", _jsx(_components.li, {
          children: "Karpukhin et al. “Dense Passage Retrieval for Open-Domain Question Answering.” EMNLP, 2020."
        }), "\n", _jsx(_components.li, {
          children: "Cormack, Clarke, and Buettcher. “Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods.” SIGIR, 2009."
        }), "\n", _jsx(_components.li, {
          children: "Liu et al. “Self-Alignment Pretraining for Biomedical Entity Representations.” NAACL, 2021."
        }), "\n"]
      })
    })]
  });
}
export default function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = props.components || ({});
  return MDXLayout ? _jsx(MDXLayout, {
    ...props,
    children: _jsx(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent(props);
}
function _missingMdxReference(id, component) {
  throw new Error("Expected " + (component ? "component" : "object") + " `" + id + "` to be defined: you likely forgot to import, pass, or provide it.");
}
