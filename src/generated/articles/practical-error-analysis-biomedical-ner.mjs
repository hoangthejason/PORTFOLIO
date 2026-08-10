// Generated from src/content/blog/practical-error-analysis-biomedical-ner.mdx; do not edit.
import {Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs} from "react/jsx-runtime";
function _createMdxContent(props) {
  const _components = {
    annotation: "annotation",
    code: "code",
    figcaption: "figcaption",
    figure: "figure",
    h2: "h2",
    h3: "h3",
    li: "li",
    math: "math",
    mfrac: "mfrac",
    mi: "mi",
    mn: "mn",
    mo: "mo",
    mover: "mover",
    mrow: "mrow",
    mspace: "mspace",
    msub: "msub",
    mtext: "mtext",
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
  }, {Callout, Definition, EquationNote, References} = _components;
  if (!Callout) _missingMdxReference("Callout", true);
  if (!Definition) _missingMdxReference("Definition", true);
  if (!EquationNote) _missingMdxReference("EquationNote", true);
  if (!References) _missingMdxReference("References", true);
  return _jsxs(_Fragment, {
    children: [_jsx(_components.p, {
      children: "An entity recognizer can gain half an F1 point while becoming worse on the cases\nthat matter to a downstream linker. The aggregate number is useful for comparison,\nbut it cannot tell us whether errors come from tokenization, missing clinical\nabbreviations, inconsistent boundaries, label confusion, or annotation noise."
    }), "\n", _jsx(_components.p, {
      children: "Error analysis is the bridge between an evaluation result and the next experiment.\nThe goal is not to collect colourful examples. It is to partition errors so that\neach large bucket suggests a different intervention."
    }), "\n", _jsx(_components.h2, {
      id: "start-with-the-evaluation-contract",
      children: "Start with the evaluation contract"
    }), "\n", _jsx(_components.p, {
      children: "For exact-match span evaluation, a predicted entity is correct only when its start\noffset, end offset, and type equal a gold entity:"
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
                  children: "match"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsxs(_components.mover, {
                  accent: "true",
                  children: [_jsx(_components.mi, {
                    children: "e"
                  }), _jsx(_components.mo, {
                    children: "^"
                  })]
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
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "["
                }), _jsxs(_components.msub, {
                  children: [_jsxs(_components.mover, {
                    accent: "true",
                    children: [_jsx(_components.mi, {
                      children: "e"
                    }), _jsx(_components.mo, {
                      children: "^"
                    })]
                  }), _jsx(_components.mtext, {
                    children: "start"
                  })]
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "e"
                  }), _jsx(_components.mtext, {
                    children: "start"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "]"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "["
                }), _jsxs(_components.msub, {
                  children: [_jsxs(_components.mover, {
                    accent: "true",
                    children: [_jsx(_components.mi, {
                      children: "e"
                    }), _jsx(_components.mo, {
                      children: "^"
                    })]
                  }), _jsx(_components.mtext, {
                    children: "end"
                  })]
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "e"
                  }), _jsx(_components.mtext, {
                    children: "end"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "]"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "["
                }), _jsxs(_components.msub, {
                  children: [_jsxs(_components.mover, {
                    accent: "true",
                    children: [_jsx(_components.mi, {
                      children: "e"
                    }), _jsx(_components.mo, {
                      children: "^"
                    })]
                  }), _jsx(_components.mtext, {
                    children: "type"
                  })]
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "e"
                  }), _jsx(_components.mtext, {
                    children: "type"
                  })]
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "]"
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\operatorname{match}(\\hat e,e)\n=\n[\\hat e_{\\text{start}}=e_{\\text{start}}]\n[\\hat e_{\\text{end}}=e_{\\text{end}}]\n[\\hat e_{\\text{type}}=e_{\\text{type}}]."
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
                children: "match"
              })
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord accent",
              children: _jsx(_components.span, {
                className: "vlist-t",
                children: _jsx(_components.span, {
                  className: "vlist-r",
                  children: _jsxs(_components.span, {
                    className: "vlist",
                    style: {
                      height: "0.6944em"
                    },
                    children: [_jsxs(_components.span, {
                      style: {
                        top: "-3em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
                        }
                      }), _jsx(_components.span, {
                        className: "mord mathnormal",
                        children: "e"
                      })]
                    }), _jsxs(_components.span, {
                      style: {
                        top: "-3em"
                      },
                      children: [_jsx(_components.span, {
                        className: "pstrut",
                        style: {
                          height: "3em"
                        }
                      }), _jsx(_components.span, {
                        className: "accent-body",
                        style: {
                          left: "-0.1944em"
                        },
                        children: _jsx(_components.span, {
                          className: "mord",
                          children: "^"
                        })
                      })]
                    })]
                  })
                })
              })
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
                height: "1em",
                verticalAlign: "-0.25em"
              }
            }), _jsx(_components.span, {
              className: "mopen",
              children: "["
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord accent",
                children: _jsx(_components.span, {
                  className: "vlist-t",
                  children: _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsxs(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.6944em"
                      },
                      children: [_jsxs(_components.span, {
                        style: {
                          top: "-3em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "mord mathnormal",
                          children: "e"
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "accent-body",
                          style: {
                            left: "-0.1944em"
                          },
                          children: _jsx(_components.span, {
                            className: "mord",
                            children: "^"
                          })
                        })]
                      })]
                    })
                  })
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
                        height: "0.2806em"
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
                            className: "mord mtight",
                            children: _jsx(_components.span, {
                              className: "mord text mtight",
                              children: _jsx(_components.span, {
                                className: "mord mtight",
                                children: "start"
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
                children: "e"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.2806em"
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
                            className: "mord mtight",
                            children: _jsx(_components.span, {
                              className: "mord text mtight",
                              children: _jsx(_components.span, {
                                className: "mord mtight",
                                children: "start"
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
              className: "mclose",
              children: "]"
            }), _jsx(_components.span, {
              className: "mopen",
              children: "["
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord accent",
                children: _jsx(_components.span, {
                  className: "vlist-t",
                  children: _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsxs(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.6944em"
                      },
                      children: [_jsxs(_components.span, {
                        style: {
                          top: "-3em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "mord mathnormal",
                          children: "e"
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "accent-body",
                          style: {
                            left: "-0.1944em"
                          },
                          children: _jsx(_components.span, {
                            className: "mord",
                            children: "^"
                          })
                        })]
                      })]
                    })
                  })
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
                            className: "mord mtight",
                            children: _jsx(_components.span, {
                              className: "mord text mtight",
                              children: _jsx(_components.span, {
                                className: "mord mtight",
                                children: "end"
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
                children: "e"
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
                            className: "mord mtight",
                            children: _jsx(_components.span, {
                              className: "mord text mtight",
                              children: _jsx(_components.span, {
                                className: "mord mtight",
                                children: "end"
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
              className: "mclose",
              children: "]"
            }), _jsx(_components.span, {
              className: "mopen",
              children: "["
            }), _jsxs(_components.span, {
              className: "mord",
              children: [_jsx(_components.span, {
                className: "mord accent",
                children: _jsx(_components.span, {
                  className: "vlist-t",
                  children: _jsx(_components.span, {
                    className: "vlist-r",
                    children: _jsxs(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.6944em"
                      },
                      children: [_jsxs(_components.span, {
                        style: {
                          top: "-3em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "mord mathnormal",
                          children: "e"
                        })]
                      }), _jsxs(_components.span, {
                        style: {
                          top: "-3em"
                        },
                        children: [_jsx(_components.span, {
                          className: "pstrut",
                          style: {
                            height: "3em"
                          }
                        }), _jsx(_components.span, {
                          className: "accent-body",
                          style: {
                            left: "-0.1944em"
                          },
                          children: _jsx(_components.span, {
                            className: "mord",
                            children: "^"
                          })
                        })]
                      })]
                    })
                  })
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
                        height: "0.2806em"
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
                            className: "mord mtight",
                            children: _jsx(_components.span, {
                              className: "mord text mtight",
                              children: _jsx(_components.span, {
                                className: "mord mtight",
                                children: "type"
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
                        height: "0.2861em"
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
                children: "e"
              }), _jsx(_components.span, {
                className: "msupsub",
                children: _jsxs(_components.span, {
                  className: "vlist-t vlist-t2",
                  children: [_jsxs(_components.span, {
                    className: "vlist-r",
                    children: [_jsx(_components.span, {
                      className: "vlist",
                      style: {
                        height: "0.2806em"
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
                            className: "mord mtight",
                            children: _jsx(_components.span, {
                              className: "mord text mtight",
                              children: _jsx(_components.span, {
                                className: "mord mtight",
                                children: "type"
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
                        height: "0.2861em"
                      },
                      children: _jsx(_components.span, {})
                    })
                  })]
                })
              })]
            }), _jsx(_components.span, {
              className: "mclose",
              children: "]"
            }), _jsx(_components.span, {
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsx(_components.p, {
      children: "With the resulting counts,"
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
                  children: "P"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.mfrac, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "T"
                    }), _jsx(_components.mi, {
                      children: "P"
                    })]
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "T"
                    }), _jsx(_components.mi, {
                      children: "P"
                    }), _jsx(_components.mo, {
                      children: "+"
                    }), _jsx(_components.mi, {
                      children: "F"
                    }), _jsx(_components.mi, {
                      children: "P"
                    })]
                  })]
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mspace, {
                  width: "2em"
                }), _jsx(_components.mi, {
                  children: "R"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.mfrac, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "T"
                    }), _jsx(_components.mi, {
                      children: "P"
                    })]
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "T"
                    }), _jsx(_components.mi, {
                      children: "P"
                    }), _jsx(_components.mo, {
                      children: "+"
                    }), _jsx(_components.mi, {
                      children: "F"
                    }), _jsx(_components.mi, {
                      children: "N"
                    })]
                  })]
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mspace, {
                  width: "2em"
                }), _jsxs(_components.msub, {
                  children: [_jsx(_components.mi, {
                    children: "F"
                  }), _jsx(_components.mn, {
                    children: "1"
                  })]
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.mfrac, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsx(_components.mn, {
                      children: "2"
                    }), _jsx(_components.mi, {
                      children: "P"
                    }), _jsx(_components.mi, {
                      children: "R"
                    })]
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      children: "P"
                    }), _jsx(_components.mo, {
                      children: "+"
                    }), _jsx(_components.mi, {
                      children: "R"
                    })]
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "P=\\frac{TP}{TP+FP},\n\\qquad\nR=\\frac{TP}{TP+FN},\n\\qquad\nF_1=\\frac{2PR}{P+R}."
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
                height: "0.6833em"
              }
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.1389em"
              },
              children: "P"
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
                height: "2.1297em",
                verticalAlign: "-0.7693em"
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
                        height: "1.3603em"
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
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "T"
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "P"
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
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "F"
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "P"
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
                        }), _jsxs(_components.span, {
                          className: "mord",
                          children: [_jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "T"
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "P"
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
                        height: "0.7693em"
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
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              style: {
                marginRight: "0.0077em"
              },
              children: "R"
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
                height: "2.1297em",
                verticalAlign: "-0.7693em"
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
                        height: "1.3603em"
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
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "T"
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "P"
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
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "F"
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.109em"
                            },
                            children: "N"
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
                        }), _jsxs(_components.span, {
                          className: "mord",
                          children: [_jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "T"
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "P"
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
                        height: "0.7693em"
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
                className: "mord mathnormal",
                style: {
                  marginRight: "0.1389em"
                },
                children: "F"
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
                          marginLeft: "-0.1389em",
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
                height: "2.1297em",
                verticalAlign: "-0.7693em"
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
                        height: "1.3603em"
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
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "P"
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
                            style: {
                              marginRight: "0.0077em"
                            },
                            children: "R"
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
                        }), _jsxs(_components.span, {
                          className: "mord",
                          children: [_jsx(_components.span, {
                            className: "mord",
                            children: "2"
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.1389em"
                            },
                            children: "P"
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            style: {
                              marginRight: "0.0077em"
                            },
                            children: "R"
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
                        height: "0.7693em"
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
      children: "Before inspecting examples, write down the contract:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "Are spans represented by characters, bytes, or token indexes?"
      }), "\n", _jsx(_components.li, {
        children: "Are end offsets inclusive or exclusive?"
      }), "\n", _jsx(_components.li, {
        children: "Is evaluation strict, overlap-based, or both?"
      }), "\n", _jsx(_components.li, {
        children: "Are discontinuous or nested entities supported?"
      }), "\n", _jsx(_components.li, {
        children: "Does Unicode normalization happen before offsets are created?"
      }), "\n", _jsx(_components.li, {
        children: "Is micro averaging used across entity types?"
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "An offset conversion bug can look exactly like a boundary weakness. Reconstruct\nthe substring from every evaluated span and assert that it equals the stored entity\ntext."
    }), "\n", _jsx(Callout, {
      tone: "warning",
      title: "Do not begin from false positives alone",
      children: _jsx(_components.p, {
        children: "A boundary mismatch often produces both a false positive and a false negative for\nthe same mention. Pair overlapping predictions and gold spans before assigning\nerror categories, or the taxonomy will count one modelling decision twice."
      })
    }), "\n", _jsx(_components.h2, {
      id: "pair-spans-before-classifying-errors",
      children: "Pair spans before classifying errors"
    }), "\n", _jsx(_components.p, {
      children: "Construct a bipartite graph between unmatched predictions and unmatched gold\nentities. Connect spans that overlap. A simple deterministic pairing strategy is:"
    }), "\n", _jsxs(_components.ol, {
      children: ["\n", _jsx(_components.li, {
        children: "prefer pairs with the greatest intersection-over-union;"
      }), "\n", _jsx(_components.li, {
        children: "break ties with matching entity type;"
      }), "\n", _jsx(_components.li, {
        children: "leave spans with no overlap unpaired."
      }), "\n"]
    }), "\n", _jsxs(_components.p, {
      children: ["For character intervals ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "a"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "a"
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
              children: "a"
            })]
          })
        })]
      }), " and ", _jsxs(_components.span, {
        className: "katex",
        children: [_jsx(_components.span, {
          className: "katex-mathml",
          children: _jsx(_components.math, {
            xmlns: "http://www.w3.org/1998/Math/MathML",
            children: _jsxs(_components.semantics, {
              children: [_jsx(_components.mrow, {
                children: _jsx(_components.mi, {
                  children: "b"
                })
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "b"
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
              children: "b"
            })]
          })
        })]
      }), ","]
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
                  children: "IoU"
                }), _jsx(_components.mo, {
                  children: "⁡"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: "("
                }), _jsx(_components.mi, {
                  children: "a"
                }), _jsx(_components.mo, {
                  separator: "true",
                  children: ","
                }), _jsx(_components.mi, {
                  children: "b"
                }), _jsx(_components.mo, {
                  stretchy: "false",
                  children: ")"
                }), _jsx(_components.mo, {
                  children: "="
                }), _jsxs(_components.mfrac, {
                  children: [_jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      mathvariant: "normal",
                      children: "∣"
                    }), _jsx(_components.mi, {
                      children: "a"
                    }), _jsx(_components.mo, {
                      children: "∩"
                    }), _jsx(_components.mi, {
                      children: "b"
                    }), _jsx(_components.mi, {
                      mathvariant: "normal",
                      children: "∣"
                    })]
                  }), _jsxs(_components.mrow, {
                    children: [_jsx(_components.mi, {
                      mathvariant: "normal",
                      children: "∣"
                    }), _jsx(_components.mi, {
                      children: "a"
                    }), _jsx(_components.mo, {
                      children: "∪"
                    }), _jsx(_components.mi, {
                      children: "b"
                    }), _jsx(_components.mi, {
                      mathvariant: "normal",
                      children: "∣"
                    })]
                  })]
                }), _jsx(_components.mi, {
                  mathvariant: "normal",
                  children: "."
                })]
              }), _jsx(_components.annotation, {
                encoding: "application/x-tex",
                children: "\\operatorname{IoU}(a,b)\n=\n\\frac{|a\\cap b|}{|a\\cup b|}."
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
                children: "IoU"
              })
            }), _jsx(_components.span, {
              className: "mopen",
              children: "("
            }), _jsx(_components.span, {
              className: "mord mathnormal",
              children: "a"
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
              children: "b"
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
                height: "2.363em",
                verticalAlign: "-0.936em"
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
                        height: "1.427em"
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
                            className: "mord",
                            children: "∣"
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            children: "a"
                          }), _jsx(_components.span, {
                            className: "mspace",
                            style: {
                              marginRight: "0.2222em"
                            }
                          }), _jsx(_components.span, {
                            className: "mbin",
                            children: "∪"
                          }), _jsx(_components.span, {
                            className: "mspace",
                            style: {
                              marginRight: "0.2222em"
                            }
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            children: "b"
                          }), _jsx(_components.span, {
                            className: "mord",
                            children: "∣"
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
                        }), _jsxs(_components.span, {
                          className: "mord",
                          children: [_jsx(_components.span, {
                            className: "mord",
                            children: "∣"
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            children: "a"
                          }), _jsx(_components.span, {
                            className: "mspace",
                            style: {
                              marginRight: "0.2222em"
                            }
                          }), _jsx(_components.span, {
                            className: "mbin",
                            children: "∩"
                          }), _jsx(_components.span, {
                            className: "mspace",
                            style: {
                              marginRight: "0.2222em"
                            }
                          }), _jsx(_components.span, {
                            className: "mord mathnormal",
                            children: "b"
                          }), _jsx(_components.span, {
                            className: "mord",
                            children: "∣"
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
              className: "mord",
              children: "."
            })]
          })]
        })]
      })
    }), "\n", _jsx(_components.p, {
      children: "This pairing does not change the official metric. It only provides a stable unit\nfor diagnosis. A maximum-weight bipartite matching is useful when nested entities\nmake greedy pairing ambiguous; for flat clinical NER, sorted greedy matching is\noften sufficient and easier to audit."
    }), "\n", _jsx(_components.h2, {
      id: "use-a-mutually-intelligible-taxonomy",
      children: "Use a mutually intelligible taxonomy"
    }), "\n", _jsx(_components.p, {
      children: "The first pass should classify each error by its visible geometry:"
    }), "\n", _jsxs(_components.table, {
      children: [_jsx(_components.thead, {
        children: _jsxs(_components.tr, {
          children: [_jsx(_components.th, {
            children: "Bucket"
          }), _jsx(_components.th, {
            children: "Prediction versus gold"
          }), _jsx(_components.th, {
            children: "Typical example"
          })]
        })
      }), _jsxs(_components.tbody, {
        children: [_jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "Exact boundary, wrong type"
          }), _jsx(_components.td, {
            children: "same interval, different label"
          }), _jsx(_components.td, {
            children: "symptom predicted as diagnosis"
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "Left boundary"
          }), _jsx(_components.td, {
            children: "same end, different start"
          }), _jsx(_components.td, {
            children: "drops a modifier"
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "Right boundary"
          }), _jsx(_components.td, {
            children: "same start, different end"
          }), _jsx(_components.td, {
            children: "includes punctuation or dosage"
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "Containment"
          }), _jsx(_components.td, {
            children: "one span strictly contains the other"
          }), _jsx(_components.td, {
            children: "includes section heading"
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "Crossing overlap"
          }), _jsx(_components.td, {
            children: "both boundaries differ"
          }), _jsx(_components.td, {
            children: "tokenization or coordination"
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "Spurious"
          }), _jsx(_components.td, {
            children: "prediction has no overlapping gold span"
          }), _jsx(_components.td, {
            children: "abbreviation ambiguity"
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "Missed"
          }), _jsx(_components.td, {
            children: "gold span has no overlapping prediction"
          }), _jsx(_components.td, {
            children: "rare surface form"
          })]
        })]
      })]
    }), "\n", _jsx(_components.p, {
      children: "Then add orthogonal attributes rather than creating hundreds of composite labels:"
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsx(_components.li, {
        children: "entity type and document section;"
      }), "\n", _jsx(_components.li, {
        children: "mention length in tokens;"
      }), "\n", _jsx(_components.li, {
        children: "seen or unseen normalized surface form;"
      }), "\n", _jsx(_components.li, {
        children: "abbreviation, misspelling, number, or negation cue;"
      }), "\n", _jsx(_components.li, {
        children: "sentence length and distance to relevant context;"
      }), "\n", _jsx(_components.li, {
        children: "model confidence and margin between the top labels;"
      }), "\n", _jsx(_components.li, {
        children: "annotator or source corpus, when those fields are available."
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "This structure lets us ask useful questions such as “Are right-boundary errors\nconcentrated in medication mentions containing dose and route?” without hard-coding\nthat scenario into the primary taxonomy."
    }), "\n", _jsx(Definition, {
      term: "Boundary error",
      children: _jsx(_components.p, {
        children: "A paired prediction and gold span have a boundary error when their intervals\noverlap but are not equal. Type correctness should be recorded separately: a\nprediction can have both a boundary error and a type error."
      })
    }), "\n", _jsx(_components.h2, {
      id: "build-an-auditable-error-record",
      children: "Build an auditable error record"
    }), "\n", _jsx(_components.p, {
      children: "Do not reduce the analysis to a notebook cell that prints nearby text. Store a\nserializable record that can be sorted, sampled, and diffed between model versions."
    }), "\n", _jsxs(_components.figure, {
      "data-rehype-pretty-code-figure": "",
      children: [_jsx(_components.figcaption, {
        "data-rehype-pretty-code-title": "",
        "data-language": "typescript",
        "data-theme": "github-dark-dimmed",
        children: "error-record.ts"
      }), _jsx(_components.pre, {
        tabIndex: "0",
        "data-language": "typescript",
        "data-theme": "github-dark-dimmed",
        children: _jsxs(_components.code, {
          "data-line-numbers": "",
          "data-language": "typescript",
          "data-theme": "github-dark-dimmed",
          style: {
            display: "grid"
          },
          "data-line-numbers-max-digits": "2",
          children: [_jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "type"
            }), _jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: " Span"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: " ="
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " {"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: "  start"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: ":"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " number"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ";"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: "  end"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: ":"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " number"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "; "
            }), _jsx(_components.span, {
              style: {
                color: "#768390"
              },
              children: "// exclusive"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: "  label"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: ":"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " string"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ";"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: "  text"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: ":"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " string"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ";"
            })]
          }), "\n", _jsx(_components.span, {
            "data-line": "",
            children: _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "};"
            })
          }), "\n", _jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "type"
            }), _jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: " Geometry"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: " ="
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "  |"
            }), _jsx(_components.span, {
              style: {
                color: "#96D0FF"
              },
              children: " \"exact\""
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "  |"
            }), _jsx(_components.span, {
              style: {
                color: "#96D0FF"
              },
              children: " \"left-boundary\""
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "  |"
            }), _jsx(_components.span, {
              style: {
                color: "#96D0FF"
              },
              children: " \"right-boundary\""
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            "data-highlighted-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "  |"
            }), _jsx(_components.span, {
              style: {
                color: "#96D0FF"
              },
              children: " \"containment\""
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            "data-highlighted-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "  |"
            }), _jsx(_components.span, {
              style: {
                color: "#96D0FF"
              },
              children: " \"crossing\""
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            "data-highlighted-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "  |"
            }), _jsx(_components.span, {
              style: {
                color: "#96D0FF"
              },
              children: " \"spurious\""
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            "data-highlighted-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "  |"
            }), _jsx(_components.span, {
              style: {
                color: "#96D0FF"
              },
              children: " \"missed\""
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ";"
            })]
          }), "\n", _jsx(_components.span, {
            "data-line": "",
            "data-highlighted-line": "",
            children: " "
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            "data-highlighted-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "type"
            }), _jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: " ErrorRecord"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: " ="
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " {"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            "data-highlighted-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: "  documentId"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: ":"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " string"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ";"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            "data-highlighted-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: "  prediction"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "?:"
            }), _jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: " Span"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ";"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            "data-highlighted-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: "  gold"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "?:"
            }), _jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: " Span"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ";"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            "data-highlighted-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: "  geometry"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: ":"
            }), _jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: " Geometry"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ";"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            "data-highlighted-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: "  typeCorrect"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: ":"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " boolean"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: " |"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " null"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ";"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            "data-highlighted-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: "  context"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: ":"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " string"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ";"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            "data-highlighted-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: "  confidence"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "?:"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " number"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ";"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            "data-highlighted-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: "  attributes"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: ":"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " string"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "[];"
            })]
          }), "\n", _jsx(_components.span, {
            "data-line": "",
            children: _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "};"
            })
          }), "\n", _jsx(_components.span, {
            "data-line": "",
            children: " "
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "function"
            }), _jsx(_components.span, {
              style: {
                color: "#DCBDFB"
              },
              children: " overlaps"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "("
            }), _jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: "a"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: ":"
            }), _jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: " Span"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ", "
            }), _jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: "b"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: ":"
            }), _jsx(_components.span, {
              style: {
                color: "#F69D50"
              },
              children: " Span"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: ")"
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: ":"
            }), _jsx(_components.span, {
              style: {
                color: "#6CB6FF"
              },
              children: " boolean"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " {"
            })]
          }), "\n", _jsxs(_components.span, {
            "data-line": "",
            children: [_jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "  return"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " Math."
            }), _jsx(_components.span, {
              style: {
                color: "#DCBDFB"
              },
              children: "max"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "(a.start, b.start) "
            }), _jsx(_components.span, {
              style: {
                color: "#F47067"
              },
              children: "<"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: " Math."
            }), _jsx(_components.span, {
              style: {
                color: "#DCBDFB"
              },
              children: "min"
            }), _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "(a.end, b.end);"
            })]
          }), "\n", _jsx(_components.span, {
            "data-line": "",
            children: _jsx(_components.span, {
              style: {
                color: "#ADBAC7"
              },
              children: "}"
            })
          })]
        })
      })]
    }), "\n", _jsx(_components.p, {
      children: "Include document identifiers and offsets, but handle clinical text according to the\ndata-use agreement. An error dashboard should not become an uncontrolled copy of\nsensitive notes."
    }), "\n", _jsx(_components.h2, {
      id: "slice-by-mechanism-not-only-by-label",
      children: "Slice by mechanism, not only by label"
    }), "\n", _jsxs(_components.p, {
      children: ["Per-type recall reveals that ", _jsx(_components.code, {
        children: "MEDICATION"
      }), " is weaker than ", _jsx(_components.code, {
        children: "PROBLEM"
      }), ", but it still\nmixes several mechanisms. More diagnostic slices include:"]
    }), "\n", _jsxs(_components.ul, {
      children: ["\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "lexical novelty:"
        }), " mention surface form never occurred in training;"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "context dependence:"
        }), " abbreviation requires its section or surrounding tokens;"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "composition:"
        }), " multi-token mention contains a head plus modifiers;"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "format variation:"
        }), " unit, punctuation, casing, or OCR noise;"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "label interaction:"
        }), " two adjacent entities create an illegal or unlikely BIO\ntransition;"]
      }), "\n", _jsxs(_components.li, {
        children: [_jsx(_components.strong, {
          children: "guideline ambiguity:"
        }), " equally plausible spans receive different annotations."]
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "Always report each slice’s support beside its metric. A 30-point recall drop on\nthree entities is an investigation prompt, not a reliable population estimate."
    }), "\n", _jsx(EquationNote, {
      label: "Confidence intervals matter",
      children: _jsx(_components.p, {
        children: "For small slices, bootstrap documents rather than individual mentions. Mentions\nwithin the same clinical note are correlated, so mention-level resampling produces\nintervals that are too optimistic."
      })
    }), "\n", _jsx(_components.h2, {
      id: "inspect-the-pipeline-boundaries",
      children: "Inspect the pipeline boundaries"
    }), "\n", _jsx(_components.p, {
      children: "In a biomedical system, the recognizer rarely stands alone. A predicted span may\nbe passed to assertion detection, normalization, and entity linking. Evaluate at\nthose interfaces."
    }), "\n", _jsx(_components.h3, {
      id: "tokenization-and-offsets",
      children: "Tokenization and offsets"
    }), "\n", _jsxs(_components.p, {
      children: ["Compare character spans before subword alignment and after reconstruction. Hyphens,\nVietnamese combining marks, units such as ", _jsx(_components.code, {
        children: "mg/mL"
      }), ", and de-identified placeholders\ndeserve explicit tests. If the gold label begins inside a tokenizer token, document\nthe alignment policy rather than silently rounding."]
    }), "\n", _jsx(_components.h3, {
      id: "crf-constraints",
      children: "CRF constraints"
    }), "\n", _jsx(_components.p, {
      children: "Count illegal BIO sequences before any repair step. If a CRF eliminates illegal\ntransitions but boundary errors persist, the issue is probably in emissions or\nannotation rather than structural decoding. Inspect transition scores only after\nconfirming their row/column convention."
    }), "\n", _jsx(_components.h3, {
      id: "entity-linking",
      children: "Entity linking"
    }), "\n", _jsxs(_components.p, {
      children: ["Measure whether the gold concept is recoverable from the ", _jsx(_components.strong, {
        children: "gold span"
      }), " and from the\n", _jsx(_components.strong, {
        children: "predicted span"
      }), ". The difference separates retrieval weakness from upstream\nboundary damage. A linker tolerant of modifiers may make some strict NER errors\noperationally harmless; an exact lexical linker may amplify them."]
    }), "\n", _jsx(_components.h2, {
      id: "compare-models-on-the-same-entities",
      children: "Compare models on the same entities"
    }), "\n", _jsx(_components.p, {
      children: "Two aggregate reports hide whether model B truly fixes model A. Join predictions by\ndocument and gold entity, then build four sets:"
    }), "\n", _jsxs(_components.ol, {
      children: ["\n", _jsx(_components.li, {
        children: "correct for both models;"
      }), "\n", _jsx(_components.li, {
        children: "fixed by the new model;"
      }), "\n", _jsx(_components.li, {
        children: "regressed by the new model;"
      }), "\n", _jsx(_components.li, {
        children: "wrong for both."
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "Read comparable samples from the fixed and regressed sets. If improvements mainly\ncome from frequent short mentions while regressions hit long rare mentions, the\nsame F1 delta has a different interpretation than a uniform improvement."
    }), "\n", _jsx(_components.p, {
      children: "A useful review sheet includes the sentence, gold span, both predictions, both\nconfidences, taxonomy fields, and a short analyst note. Blind the model names during\nmanual review when practical; knowledge of which system is “new” invites motivated\nexplanations."
    }), "\n", _jsx(_components.h2, {
      id: "turn-buckets-into-experiments",
      children: "Turn buckets into experiments"
    }), "\n", _jsx(_components.p, {
      children: "An error bucket is valuable when it changes a decision:"
    }), "\n", _jsxs(_components.table, {
      children: [_jsx(_components.thead, {
        children: _jsxs(_components.tr, {
          children: [_jsx(_components.th, {
            children: "Observation"
          }), _jsx(_components.th, {
            children: "Plausible next test"
          })]
        })
      }), _jsxs(_components.tbody, {
        children: [_jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "unseen abbreviations dominate misses"
          }), _jsx(_components.td, {
            children: "abbreviation expansion or retrieval-augmented features"
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "long medication spans lose dose suffixes"
          }), _jsx(_components.td, {
            children: "guideline review, targeted examples, boundary objective"
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "errors cluster after subword splits"
          }), _jsx(_components.td, {
            children: "audit label alignment and tokenizer normalization"
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "exact span, wrong semantic type"
          }), _jsx(_components.td, {
            children: "improve contextual representation or revise label definitions"
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "gold inconsistencies dominate reviewed errors"
          }), _jsx(_components.td, {
            children: "double annotation and adjudication"
          })]
        }), _jsxs(_components.tr, {
          children: [_jsx(_components.td, {
            children: "NER boundary errors barely affect linking"
          }), _jsx(_components.td, {
            children: "optimize the end-to-end metric as well as strict F1"
          })]
        })]
      })]
    }), "\n", _jsx(_components.p, {
      children: "Avoid changing the model, decoder, augmentation, and annotation rules in one step.\nThe taxonomy should make a small causal experiment possible."
    }), "\n", _jsx(Callout, {
      tone: "insight",
      title: "A productive stopping rule",
      children: _jsx(_components.p, {
        children: "Stop reading random errors when the leading categories are stable across two\nindependent samples and the next experiment is specific enough to falsify a\nhypothesis."
      })
    }), "\n", _jsx(_components.h2, {
      id: "a-compact-review-protocol",
      children: "A compact review protocol"
    }), "\n", _jsx(_components.p, {
      children: "For each model checkpoint:"
    }), "\n", _jsxs(_components.ol, {
      children: ["\n", _jsx(_components.li, {
        children: "freeze the evaluation script and dataset version;"
      }), "\n", _jsx(_components.li, {
        children: "compute strict metrics and per-type supports;"
      }), "\n", _jsx(_components.li, {
        children: "pair overlapping unmatched spans;"
      }), "\n", _jsx(_components.li, {
        children: "assign geometry automatically;"
      }), "\n", _jsx(_components.li, {
        children: "stratify by type, novelty, length, and section;"
      }), "\n", _jsx(_components.li, {
        children: "manually review balanced samples from the largest and most costly buckets;"
      }), "\n", _jsx(_components.li, {
        children: "compare fixes and regressions against the previous model;"
      }), "\n", _jsx(_components.li, {
        children: "write one hypothesis, one intervention, and one expected slice-level change."
      }), "\n"]
    }), "\n", _jsx(_components.p, {
      children: "The result is not merely a better report. It is a feedback system connecting data,\nmodel structure, decoding, and downstream behavior—exactly the information a\nsingle F1 score necessarily discards."
    }), "\n", _jsx(_components.h2, {
      id: "references",
      children: "References"
    }), "\n", _jsx(References, {
      title: "Further reading",
      children: _jsxs(_components.ol, {
        children: ["\n", _jsx(_components.li, {
          children: "Chinchor and Sundheim. “MUC-5 Evaluation Metrics.” Fifth Message Understanding Conference, 1993."
        }), "\n", _jsx(_components.li, {
          children: "Fu, Liu, and Neubig. “Interpretable Multi-dataset Evaluation for Named Entity Recognition.” EMNLP, 2020."
        }), "\n", _jsx(_components.li, {
          children: "Reimers and Gurevych. “Reporting Score Distributions Makes a Difference.” EMNLP, 2017."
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
